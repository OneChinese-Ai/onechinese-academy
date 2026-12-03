"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import QRCode from "qrcode";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/th";
import { site } from "@/content/site";
import { withAmount } from "@/lib/promptpay";
import { normalizeSlotKey, openDates, slotLabel, slotTime, slotsForDate, weekday } from "@/lib/slots";

type Status = "idle" | "sending" | "done" | "error" | "taken";
const cfg = site.booking;
const localeTag: Record<Locale, string> = { th: "th-TH", en: "en-GB", zh: "zh-CN" };

// The page is pre-rendered at build time, so "now" must come from the visitor's browser.
const pageLoadedAt = typeof window === "undefined" ? 0 : Date.now();
const noop = () => () => {};
const useIsClient = () => useSyncExternalStore(noop, () => true, () => false);

/** Shrinks the slip photo before upload so it sends quickly. */
async function compressImage(file: File): Promise<{ name: string; type: string; data: string }> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
  return { name: file.name.replace(/\.\w+$/, "") + ".jpg", type: "image/jpeg", data: dataUrl.split(",")[1] };
}

export function BookingForm({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.booking;
  const [courseId, setCourseId] = useState<string>(site.courses[0].id);
  const [plan, setPlan] = useState<"hourly" | "package">("hourly");
  const [hitMax, setHitMax] = useState(false);
  const [booked, setBooked] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(Boolean(cfg.apiUrl));
  const now = useIsClient() ? pageLoadedAt : null;
  const [date, setDate] = useState<string | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [form, setForm] = useState({ name: "", phone: "", email: "", note: "" });
  const [slip, setSlip] = useState<File | null>(null);
  const [qr, setQr] = useState<{ amount: number; url: string } | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [showRequired, setShowRequired] = useState(false);

  const course = site.courses.find((c) => c.id === courseId)!;
  const pkg = cfg.package;
  // The package only makes sense where it is cheaper than paying per hour
  const packageAllowed = pkg.price < pkg.hours * course.price;
  const isPackage = plan === "package" && packageAllowed;
  const activePlan = isPackage ? "package" : "hourly";
  const total = isPackage ? (picked.length ? pkg.price : 0) : picked.length * course.price;
  const fill = (s: string, n = 0) => s.replace("{hours}", String(pkg.hours)).replace("{n}", String(n));
  const courseLabel = isPackage
    ? `${course.name.th} — ${fill(dict.booking.planPackage)} (${pkg.price} บาท)`
    : `${course.name.th} (${course.price} บาท/ชม.)`;
  // Amount the Google script would compute on its own (it may not know this course or the package)
  const backendId = (cfg.backendCourseIds as readonly string[]).includes(courseId) ? courseId : "hsk";
  const amountDiffers = isPackage || backendId !== courseId;
  const nf = useMemo(() => new Intl.NumberFormat(localeTag[lang]), [lang]);
  const dates = useMemo(() => openDates(cfg), []);

  useEffect(() => {
    if (!cfg.apiUrl) return;
    fetch(`${cfg.apiUrl}?action=slots`)
      .then((res) => res.json() as Promise<{ slots?: string[] }>)
      .then((json) => setBooked(new Set((json.slots ?? []).map(normalizeSlotKey).filter((k): k is string => !!k))))
      .catch(() => {
        /* show all slots; the server still rejects double bookings */
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (total <= 0) return;
    QRCode.toDataURL(withAmount(cfg.promptpayPayload, total), { width: 480, margin: 1 }).then((url) =>
      setQr({ amount: total, url }),
    );
  }, [total]);
  const qrUrl = qr && qr.amount === total && total > 0 ? qr.url : "";

  const available = useMemo(() => {
    const map = new Map<string, string[]>();
    if (now === null) return map;
    for (const d of dates) map.set(d, slotsForDate(d, cfg, booked, now));
    return map;
  }, [dates, booked, now]);

  // Hide days that have already passed (Thailand time), so old months don't show
  const shownDates = useMemo(() => {
    if (now === null || cfg.allowPastDates) return dates;
    const today = new Date(now + 7 * 3600_000).toISOString().slice(0, 10);
    return dates.filter((d) => d >= today);
  }, [dates, now]);
  const months = useMemo(() => [...new Set(shownDates.map((d) => d.slice(0, 7)))], [shownDates]);
  const [monthIdx, setMonthIdx] = useState<number | null>(null);
  // Start on the current month (Thailand time) when it is in range
  const thisMonth = now === null ? "" : new Date(now + 7 * 3600_000).toISOString().slice(0, 7);
  const startIdx = Math.max(0, months.indexOf(thisMonth));
  const month = months[Math.min(monthIdx ?? startIdx, months.length - 1)];
  const toggle = (key: string) => {
    if (!picked.includes(key) && isPackage && picked.length >= pkg.hours) return setHitMax(true);
    setHitMax(false);
    setPicked((p) => (p.includes(key) ? p.filter((k) => k !== key) : [...p, key].sort((a, b) => slotTime(a) - slotTime(b))));
  };
  const choosePlan = (next: "hourly" | "package") => {
    setPlan(next);
    setHitMax(false);
    if (next === "package") setPicked((p) => p.slice(0, pkg.hours));
  };
  const dateLabel = (d: string) =>
    new Date(`${d}T00:00:00Z`).toLocaleDateString(localeTag[lang], { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" });

  const ready = picked.length > 0 && form.name.trim() && form.phone.trim() && (slip || !cfg.apiUrl);

  async function submit() {
    if (!ready) return setShowRequired(true);
    setStatus("sending");
    try {
      const res = await fetch(cfg.apiUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" }, // avoids a CORS preflight to Apps Script
        body: JSON.stringify({
          course: courseLabel,
          plan,
          courseId: backendId,
          slots: picked,
          amount: total,
          ...form,
          note: amountDiffers ? `[ยอดที่ถูกต้อง ${total} บาท] ${form.note}`.trim() : form.note,
          lang,
          slip: slip ? await compressImage(slip) : null,
        }),
      });
      const json = (await res.json()) as { ok: boolean; error?: string; taken?: string[] };
      if (json.ok) return setStatus("done");
      if (json.error === "taken") {
        setPicked((p) => p.filter((k) => !json.taken?.includes(k)));
        setBooked((b) => new Set([...b, ...(json.taken ?? [])]));
        return setStatus("taken");
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  const mailto = useMemo(() => {
    const lines = [
      `${t.step1}: ${course.name[lang]}`,
      isPackage && `${t.planTitle}: ${fill(t.planPackage)} (${nf.format(pkg.price)} THB)`,
      `${t.selected}:`,
      ...picked.map((k) => `- ${dateLabel(k.slice(0, 10))} ${slotLabel(k)}`),
      `${t.total}: ${nf.format(total)} THB`,
      `${t.name}: ${form.name}`,
      `${t.phone}: ${form.phone}`,
      `${t.email}: ${form.email}`,
      form.note && `${t.note}: ${form.note}`,
    ].filter(Boolean);
    return `mailto:${site.contact.email}?subject=${encodeURIComponent(t.emailSubject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [picked, form, course, total, lang, plan]);

  if (status === "done") {
    return (
      <div className="rounded-3xl bg-white p-10 text-center shadow-sm">
        <div className="text-5xl" aria-hidden>
          ✅
        </div>
        <h3 className="mt-4 text-2xl font-bold">{t.successTitle}</h3>
        <p className="mt-2 text-stone-600">{t.successDesc}</p>
      </div>
    );
  }

  const section = "rounded-3xl bg-white p-6 shadow-sm sm:p-8";
  const stepTitle = (n: number, label: string) => (
    <h3 className="flex items-center gap-3 text-lg font-bold">
      <span className="grid size-8 place-items-center rounded-full bg-brand-600 text-sm text-white">{n}</span>
      {label}
    </h3>
  );
  const input =
    "w-full rounded-xl border border-stone-300 bg-white px-4 py-3 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100";

  return (
    <div className="space-y-6 text-left">
      {/* 1. Course */}
      <div className={section}>
        {stepTitle(1, t.step1)}
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {site.courses.map((c) => (
            <label
              key={c.id}
              className={`cursor-pointer rounded-2xl border-2 p-4 transition ${
                c.id === courseId ? "border-brand-600 bg-brand-50" : "border-stone-200 hover:border-stone-300"
              }`}
            >
              <input type="radio" name="course" className="sr-only" checked={c.id === courseId} onChange={() => setCourseId(c.id)} />
              <div className="font-semibold">{c.name[lang]}</div>
              <div className="mt-1 text-sm text-stone-600">{c.desc[lang]}</div>
              <div className="mt-2 text-sm font-semibold text-brand-600">
                {nf.format(c.price)} {t.perHour}
              </div>
            </label>
          ))}
        </div>
        <div className="mt-6 text-sm font-semibold">{t.planTitle}</div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {(packageAllowed ? (["hourly", "package"] as const) : (["hourly"] as const)).map((id) => (
            <label
              key={id}
              className={`cursor-pointer rounded-2xl border-2 p-4 transition ${
                activePlan === id ? "border-brand-600 bg-brand-50" : "border-stone-200 hover:border-stone-300"
              }`}
            >
              <input type="radio" name="plan" className="sr-only" checked={activePlan === id} onChange={() => choosePlan(id)} />
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-semibold">{id === "hourly" ? t.planHourly : fill(t.planPackage)}</span>
                <span className="font-bold text-brand-600">
                  ฿{nf.format(id === "hourly" ? course.price : pkg.price)}
                  {id === "hourly" && <span className="text-sm font-medium">/{t.hours}</span>}
                </span>
              </div>
              {id === "package" && (
                <div className="mt-1 text-sm text-stone-600">
                  {dict.private.packageSave.replace("{save}", nf.format(pkg.hours * course.price - pkg.price))}
                </div>
              )}
            </label>
          ))}
        </div>
      </div>

      {/* 2. Dates & times */}
      <div className={section}>
        {stepTitle(2, t.step2)}
        <p className="mt-2 text-sm text-stone-500">{t.step2Hint}</p>
        {isPackage && <p className="mt-1 text-sm font-medium text-brand-600">{fill(t.packageHint)}</p>}
        {loading ? (
          <p className="mt-6 text-stone-500">{t.loading}</p>
        ) : (
          <div className="mt-6 grid gap-8 lg:grid-cols-2">
            <div className="space-y-6">
              {[month].filter(Boolean).map((m) => {
                const days = shownDates.filter((d) => d.startsWith(m));
                const lead = weekday(days[0]);
                const idx = months.indexOf(m);
                const nav = "grid size-9 place-items-center rounded-full border border-stone-200 text-lg transition hover:border-brand-600 disabled:invisible";
                return (
                  <div key={m}>
                    <div className="mb-3 flex items-center justify-between">
                      <button type="button" className={nav} disabled={idx === 0} onClick={() => setMonthIdx(idx - 1)} aria-label="‹">
                        ‹
                      </button>
                      <span className="font-semibold">
                        {new Date(`${m}-01T00:00:00Z`).toLocaleDateString(localeTag[lang], { timeZone: "UTC", month: "long", year: "numeric" })}
                      </span>
                      <button type="button" className={nav} disabled={idx === months.length - 1} onClick={() => setMonthIdx(idx + 1)} aria-label="›">
                        ›
                      </button>
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center text-xs text-stone-500">
                      {t.weekdays.map((w) => (
                        <div key={w} className="py-1">
                          {w}
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-7 gap-1">
                      {Array.from({ length: lead }, (_, i) => (
                        <div key={`e${i}`} />
                      ))}
                      {days.map((d) => {
                        const free = available.get(d)?.length ?? 0;
                        const count = picked.filter((k) => k.startsWith(d)).length;
                        return (
                          <button
                            key={d}
                            type="button"
                            disabled={free === 0 && count === 0}
                            onClick={() => setDate(d)}
                            className={`relative aspect-square rounded-xl text-sm font-medium transition ${
                              d === date
                                ? "bg-brand-600 text-white"
                                : free || count
                                  ? "bg-stone-100 hover:bg-brand-100"
                                  : "cursor-not-allowed text-stone-300"
                            }`}
                          >
                            {Number(d.slice(8))}
                            {count > 0 && (
                              <span className="absolute top-1 right-1 grid size-4 place-items-center rounded-full bg-gold-400 text-[10px] text-ink">
                                {count}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
            <div>
              {date ? (
                <>
                  <div className="mb-3 font-semibold">{dateLabel(date)}</div>
                  {(() => {
                    const slots = [...new Set([...(available.get(date) ?? []), ...picked.filter((k) => k.startsWith(date))])].sort();
                    return slots.length ? (
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {slots.map((k) => (
                          <button
                            key={k}
                            type="button"
                            onClick={() => toggle(k)}
                            className={`rounded-xl border-2 px-2 py-2.5 text-sm font-medium transition ${
                              picked.includes(k) ? "border-brand-600 bg-brand-600 text-white" : "border-stone-200 hover:border-brand-600"
                            }`}
                          >
                            {slotLabel(k)}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-stone-500">{t.noSlots}</p>
                    );
                  })()}
                </>
              ) : (
                <p className="rounded-2xl bg-stone-50 p-6 text-center text-stone-500">{t.pickDate}</p>
              )}
            </div>
          </div>
        )}

        <div className="mt-8 border-t border-stone-100 pt-6">
          <div className="font-semibold">
            {t.selected} {isPackage ? `(${fill(t.packageUsed, picked.length)})` : picked.length > 0 && `(${picked.length} ${t.hours})`}
          </div>
          {hitMax && <p className="mt-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">{fill(t.packageMax)}</p>}
          {picked.length ? (
            <ul className="mt-3 flex flex-wrap gap-2">
              {picked.map((k) => (
                <li key={k} className="flex items-center gap-2 rounded-full bg-brand-50 py-1.5 pr-2 pl-4 text-sm">
                  {dateLabel(k.slice(0, 10))} · {slotLabel(k)}
                  <button
                    type="button"
                    onClick={() => toggle(k)}
                    aria-label={t.remove}
                    className="grid size-6 place-items-center rounded-full text-stone-500 hover:bg-white hover:text-brand-600"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-stone-500">{t.noneSelected}</p>
          )}
        </div>
      </div>

      {/* 3. Details */}
      <div className={section}>
        {stepTitle(3, t.step3)}
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <input className={input} placeholder={`${t.name} *`} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className={input} placeholder={`${t.phone} *`} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <input
            className={`${input} sm:col-span-2`}
            type="email"
            placeholder={t.email}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <textarea
            className={`${input} sm:col-span-2`}
            rows={3}
            placeholder={t.note}
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
          />
        </div>
      </div>

      {/* 4. Payment */}
      <div className={section}>
        {stepTitle(4, t.step4)}
        <div className="mt-5 flex flex-col gap-8 md:flex-row">
          <div className="flex-1 space-y-2">
            <div className="flex justify-between text-stone-600">
              <span>{course.name[lang]}</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>
                {isPackage ? `${fill(t.planPackage)} · ${fill(t.packageUsed, picked.length)}` : `${picked.length} ${t.hours} × ${nf.format(course.price)}`}
              </span>
            </div>
            <div className="flex items-baseline justify-between border-t border-stone-100 pt-3">
              <span className="font-semibold">{t.total}</span>
              <span className="text-3xl font-bold text-brand-600">฿{nf.format(total)}</span>
            </div>
            {cfg.apiUrl && (
              <label className="mt-6 block">
                <span className="text-sm font-semibold">{t.slip} *</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setSlip(e.target.files?.[0] ?? null)}
                  className="mt-2 block w-full text-sm file:mr-4 file:rounded-full file:border-0 file:bg-stone-900 file:px-4 file:py-2 file:font-semibold file:text-white"
                />
              </label>
            )}
          </div>
          {qrUrl && (
            <div className="mx-auto w-full max-w-[260px] text-center">
              <div className="rounded-2xl border border-stone-200 p-3">
                <div className="rounded-lg bg-[#113566] py-1.5 text-xs font-bold tracking-wide text-white">THAI QR PAYMENT</div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={qrUrl} alt="PromptPay QR" className="mx-auto mt-2 w-full" />
                <div className="text-sm text-stone-600">
                  {t.accountName}: {cfg.accountName}
                </div>
                <div className="text-lg font-bold">฿{nf.format(total)}</div>
              </div>
              <p className="mt-2 text-xs text-stone-500">{t.scan}</p>
            </div>
          )}
        </div>

        {showRequired && !ready && <p className="mt-6 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">{t.required}</p>}
        {status === "taken" && <p className="mt-6 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">{t.errorTaken}</p>}
        {status === "error" && <p className="mt-6 rounded-xl bg-red-50 p-3 text-sm text-red-700">{t.errorGeneric}</p>}

        {cfg.apiUrl ? (
          <button
            type="button"
            onClick={submit}
            disabled={status === "sending"}
            className="mt-6 w-full rounded-full bg-brand-600 py-4 text-lg font-semibold text-white transition hover:bg-brand-700 disabled:opacity-60"
          >
            {status === "sending" ? t.submitting : t.submit}
          </button>
        ) : (
          <div className="mt-6">
            <p className="text-sm text-stone-600">{t.emailFallback}</p>
            <a
              href={ready ? mailto : undefined}
              onClick={() => !ready && setShowRequired(true)}
              className="mt-3 block w-full cursor-pointer rounded-full bg-brand-600 py-4 text-center text-lg font-semibold text-white transition hover:bg-brand-700"
            >
              {t.emailButton}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
