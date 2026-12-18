import type { Metadata } from "next";
import { site } from "@/content/site";
import { loadPage } from "@/i18n/page-utils";
import { PageHeader } from "@/components/PageHeader";
import { BookingForm } from "@/components/BookingForm";
import { InkMountains } from "@/components/InkMountains";
import { SectionTitle } from "@/components/SectionTitle";
import { photos } from "@/components/photos";

export async function generateMetadata({ params }: PageProps<"/[lang]/private-lessons">): Promise<Metadata> {
  const { lang, dict } = await loadPage(params);
  return {
    title: dict.private.title,
    description: dict.private.subtitle,
    alternates: { canonical: `/${lang}/private-lessons` },
  };
}

export default async function PrivateLessonsPage({ params }: PageProps<"/[lang]/private-lessons">) {
  const { lang, dict } = await loadPage(params);
  const p = dict.private;
  const nf = new Intl.NumberFormat(lang);
  const pkg = site.booking.package;

  return (
    <>
      <PageHeader title={p.title} subtitle={p.subtitle} photo={photos.private} />

      {/* Who it's for + courses */}
      <section className="relative isolate overflow-hidden bg-paper">
        <InkMountains className="absolute inset-x-0 bottom-0 -z-10 h-[45%] w-full" />
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-20 sm:py-24 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionTitle align="left">{p.forWhoTitle}</SectionTitle>
            <ul className="mt-8 space-y-5">
              {p.forWho.map((item) => (
                <li key={item} className="reveal flex gap-4 leading-relaxed text-stone-700">
                  <span aria-hidden className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-200/80">
                    <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionTitle align="left">{p.coursesTitle}</SectionTitle>
            <ul className="card-paper reveal mt-8 divide-y divide-gold-500/20 px-6 sm:px-8">
              {site.courses.map((c) => (
                <li key={c.id} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-5">
                  <div className="sm:max-w-sm">
                    <h3 className="font-display text-xl font-semibold">{c.name[lang]}</h3>
                    <p className="mt-0.5 text-sm text-stone-600">{c.desc[lang]}</p>
                  </div>
                  <span aria-hidden className="hidden flex-1 translate-y-[-0.3em] border-b border-dotted border-gold-500/50 sm:block" />
                  <p className="shrink-0 whitespace-nowrap">
                    <span className="font-display text-3xl font-semibold text-brand-600">{nf.format(c.price)}</span>
                    <span className="ml-2 text-xs tracking-wide text-stone-500">{p.perHour}</span>
                  </p>
                </li>
              ))}
            </ul>
            <div className="reveal mt-5 flex flex-col gap-4 rounded-3xl border border-gold-500/60 bg-gradient-to-br from-gold-100 via-[#fbf3df] to-white p-6 shadow-[0_24px_50px_-34px_rgb(148_112_47/0.7)] sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <h3 className="font-display text-2xl font-semibold">{p.packageTitle}</h3>
                <p className="mt-1 text-sm text-stone-600">{p.packageDesc}</p>
              </div>
              <div className="shrink-0 sm:text-right">
                <p className="whitespace-nowrap">
                  <span className="font-display text-4xl font-semibold text-brand-600">{nf.format(pkg.price)}</span>
                  <span className="ml-2 text-xs tracking-wide text-stone-500">{dict.common.baht}</span>
                </p>
                <p className="mt-1 inline-block rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
                  {p.packageSave.replace("{save}", nf.format(pkg.hours * site.courses[0].price - pkg.price))}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="grain relative isolate overflow-hidden border-y border-gold-500/15 bg-obsidian-900 text-ivory">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(50%_80%_at_100%_0%,rgb(154_27_43/0.25),transparent_70%)]" />
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
          <SectionTitle tone="dark">{p.stepsTitle}</SectionTitle>
          <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/[0.08]">
            {p.steps.map((step, i) => (
              <li key={step.title} className="reveal md:px-10 md:first:pl-0 md:last:pr-0">
                <span className="text-gold-foil font-display text-6xl font-semibold">0{i + 1}</span>
                <div className="mt-5 h-px w-full bg-gradient-to-r from-gold-400/60 to-transparent" />
                <h3 className="font-display mt-6 text-2xl font-semibold">{step.title}</h3>
                <p className="mt-2.5 leading-relaxed text-ivory/60">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Booking */}
      <section id="book" className="scroll-mt-20 bg-paper">
        <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
          <SectionTitle subtitle={p.bookSubtitle}>{p.bookTitle}</SectionTitle>
          <div className="mt-12">
            <BookingForm lang={lang} dict={dict} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-gold-500/20 bg-paper">
        <div className="mx-auto max-w-3xl px-6 py-20 sm:py-24">
          <SectionTitle>{p.faqTitle}</SectionTitle>
          <div className="card-paper reveal mt-12 divide-y divide-gold-500/20 px-6 sm:px-8">
            {p.faq.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="font-display flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-semibold [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-50 font-sans text-lg font-normal text-brand-600 ring-1 ring-brand-200/80 transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-stone-600">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
