import type { Metadata } from "next";
import { site } from "@/content/site";
import { loadPage } from "@/i18n/page-utils";
import { PageHeader } from "@/components/PageHeader";
import { BookingWidget } from "@/components/BookingWidget";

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
  const { trialPrice, trialMinutes, pricePerHour } = site.privateLesson;
  const nf = new Intl.NumberFormat(lang);
  const price = (n: number) => (n === 0 ? dict.common.free : `${nf.format(n)} ${dict.common.baht}`);

  return (
    <>
      <PageHeader title={p.title} subtitle={p.subtitle} />

      {/* Who it's for + topics */}
      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="text-2xl font-bold">{p.forWhoTitle}</h2>
          <ul className="mt-6 space-y-4">
            {p.forWho.map((item) => (
              <li key={item} className="flex gap-3 text-stone-700">
                <span aria-hidden className="mt-0.5 text-brand-600">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-bold">{p.topicsTitle}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {p.topics.map((t) => (
              <div key={t.title} className="rounded-2xl border border-stone-200 p-5">
                <h3 className="font-semibold">{t.title}</h3>
                <p className="mt-1 text-sm text-stone-600">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-stone-50">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-center text-3xl font-bold tracking-tight">{p.stepsTitle}</h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {p.steps.map((step, i) => (
              <li key={step.title} className="text-center">
                <span className="mx-auto grid size-14 place-items-center rounded-full bg-brand-600 text-xl font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-stone-600">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pricing */}
      <section className="mx-auto max-w-4xl px-6 py-20">
        <h2 className="text-center text-3xl font-bold tracking-tight">{p.pricingTitle}</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-3xl border border-stone-200 p-8">
            <p className="text-sm font-medium text-stone-500">
              {p.trialLabel} · {trialMinutes} {p.minutes}
            </p>
            <p className="mt-3 text-4xl font-bold tracking-tight">{price(trialPrice)}</p>
          </div>
          <div className="rounded-3xl bg-brand-600 p-8 text-white">
            <p className="text-sm font-medium text-brand-100">{p.regularLabel}</p>
            <p className="mt-3 flex items-baseline gap-2">
              <span className="text-4xl font-bold tracking-tight">{price(pricePerHour)}</span>
              <span className="text-sm text-brand-100">{p.perHour}</span>
            </p>
          </div>
        </div>
        <p className="mt-6 text-center text-sm text-stone-500">{p.pricingNote}</p>
      </section>

      {/* Booking */}
      <section id="book" className="scroll-mt-20 bg-gradient-to-b from-brand-50 to-white">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight">{p.bookTitle}</h2>
            <p className="mt-3 text-stone-600">{p.bookSubtitle}</p>
          </div>
          <div className="mt-10">
            <BookingWidget dict={dict} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-6 py-20">
        <h2 className="text-center text-3xl font-bold tracking-tight">{p.faqTitle}</h2>
        <div className="mt-10 divide-y divide-stone-200 border-y border-stone-200">
          {p.faq.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-medium [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="ml-4 text-brand-600 transition group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="mt-3 text-stone-600">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
