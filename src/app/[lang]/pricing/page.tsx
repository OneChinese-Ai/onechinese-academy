import type { Metadata } from "next";
import { site } from "@/content/site";
import { loadPage } from "@/i18n/page-utils";
import { PageHeader } from "@/components/PageHeader";

export async function generateMetadata({ params }: PageProps<"/[lang]/pricing">): Promise<Metadata> {
  const { lang, dict } = await loadPage(params);
  return { title: dict.pricing.title, description: dict.pricing.subtitle, alternates: { canonical: `/${lang}/pricing` } };
}

export default async function PricingPage({ params }: PageProps<"/[lang]/pricing">) {
  const { lang, dict } = await loadPage(params);
  const { pricing } = dict;
  const currency = new Intl.NumberFormat(lang, { style: "currency", currency: "THB", maximumFractionDigits: 0 });

  const plans = [
    { id: "free", plan: pricing.plans.free, price: site.prices.free, period: pricing.periods.free, featured: false },
    { id: "monthly", plan: pricing.plans.monthly, price: site.prices.monthly, period: pricing.periods.month, featured: false },
    { id: "yearly", plan: pricing.plans.yearly, price: site.prices.yearly, period: pricing.periods.year, featured: true },
  ];

  return (
    <>
      <PageHeader title={pricing.title} subtitle={pricing.subtitle} />
      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-20 lg:grid-cols-3">
        {plans.map(({ id, plan, price, period, featured }) => (
          <div
            key={id}
            className={`relative flex flex-col rounded-3xl p-8 ${
              featured ? "bg-brand-600 text-white shadow-2xl shadow-brand-600/25" : "border border-stone-200 bg-white"
            }`}
          >
            {featured && (
              <span className="absolute -top-3 left-8 rounded-full bg-gold-400 px-3 py-1 text-xs font-semibold text-ink">
                {pricing.popular}
              </span>
            )}
            <h2 className="text-xl font-semibold">{plan.name}</h2>
            <p className={`mt-1 text-sm ${featured ? "text-brand-100" : "text-stone-500"}`}>{plan.desc}</p>
            <p className="mt-6 flex items-baseline gap-2">
              <span className="text-4xl font-bold tracking-tight">{currency.format(price)}</span>
              <span className={`text-sm ${featured ? "text-brand-100" : "text-stone-500"}`}>{period}</span>
            </p>
            <ul className="mt-8 flex-1 space-y-3 text-sm">
              {plan.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <span aria-hidden className={featured ? "text-gold-400" : "text-brand-600"}>
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <a
              href={site.signupUrl}
              className={`mt-8 rounded-full px-6 py-3 text-center font-semibold transition ${
                featured ? "bg-white text-brand-700 hover:bg-brand-50" : "bg-stone-900 text-white hover:bg-stone-700"
              }`}
            >
              {plan.cta}
            </a>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-24">
        <h2 className="text-center text-3xl font-bold tracking-tight">{pricing.faqTitle}</h2>
        <div className="mt-10 divide-y divide-stone-200 border-y border-stone-200">
          {pricing.faq.map((item) => (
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
