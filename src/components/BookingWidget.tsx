import { site } from "@/content/site";
import type { Dictionary } from "@/i18n/dictionaries/th";

/** Embeds the Cal.com booking page set in site.ts, or a fallback when it isn't set yet. */
export function BookingWidget({ dict }: { dict: Dictionary }) {
  if (site.bookingUrl) {
    const src = `${site.bookingUrl}${site.bookingUrl.includes("?") ? "&" : "?"}embed=true`;
    return (
      <iframe
        src={src}
        title={dict.private.bookTitle}
        className="h-[720px] w-full rounded-2xl border border-stone-200 bg-white"
        loading="lazy"
      />
    );
  }

  const email = site.contact.email;
  return (
    <div className="rounded-2xl border-2 border-dashed border-stone-300 bg-white p-10 text-center">
      <div className="text-4xl" aria-hidden>
        🗓️
      </div>
      <h3 className="mt-4 text-xl font-semibold">{dict.private.bookingSoonTitle}</h3>
      <p className="mt-2 text-stone-600">{dict.private.bookingSoonDesc}</p>
      {email && (
        <a
          href={`mailto:${email}?subject=${encodeURIComponent(dict.private.trialLabel)}`}
          className="mt-6 inline-block rounded-full bg-brand-600 px-6 py-3 font-semibold text-white transition hover:bg-brand-700"
        >
          {email}
        </a>
      )}
    </div>
  );
}
