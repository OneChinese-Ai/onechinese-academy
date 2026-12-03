import Link from "next/link";
import { loadPage } from "@/i18n/page-utils";
import { bookingHref } from "@/components/nav";

const whyIcons = ["🎯", "🗣️", "🗓️", "💡"];

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang, dict } = await loadPage(params);
  const { hero, services, why, cta } = dict.home;

  const serviceCards = [
    { ...services.private, href: `/${lang}/private-lessons`, icon: "👩‍🏫", badge: null, featured: true },
    { ...services.group, href: `/${lang}/group-classes`, icon: "👥", badge: dict.common.comingSoon, featured: false },
    { ...services.apps, href: `/${lang}/apps`, icon: "📱", badge: null, featured: false },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-amber-50">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-10 -right-10 select-none text-[16rem] leading-none font-bold text-brand-600/5 sm:text-[22rem]"
        >
          中文
        </div>
        <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-sm font-medium text-brand-700">
            {hero.badge}
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl leading-tight font-bold tracking-tight sm:text-6xl">{hero.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-600">{hero.subtitle}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={bookingHref(lang)}
              className="rounded-full bg-brand-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand-600/20 transition hover:bg-brand-700"
            >
              {hero.primaryCta}
            </Link>
            <Link
              href={`/${lang}/private-lessons`}
              className="rounded-full border border-stone-300 bg-white px-7 py-3.5 font-semibold transition hover:border-stone-400"
            >
              {hero.secondaryCta}
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">{services.title}</h2>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {serviceCards.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className={`group relative flex flex-col rounded-3xl p-8 transition hover:-translate-y-0.5 hover:shadow-lg ${
                s.featured ? "bg-brand-600 text-white" : "border border-stone-200 bg-white"
              }`}
            >
              {s.badge && (
                <span className="absolute top-6 right-6 rounded-full bg-gold-400 px-2.5 py-1 text-xs font-semibold text-ink">
                  {s.badge}
                </span>
              )}
              <span className="text-4xl" aria-hidden>
                {s.icon}
              </span>
              <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
              <p className={`mt-2 flex-1 ${s.featured ? "text-brand-100" : "text-stone-600"}`}>{s.desc}</p>
              <span className={`mt-6 text-sm font-semibold ${s.featured ? "text-white" : "text-brand-600"}`}>
                {dict.common.learnMore} <span className="inline-block transition group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Why private lessons */}
      <section className="bg-stone-50">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">{why.title}</h2>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {why.items.map((item, i) => (
              <div key={item.title} className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="grid size-12 place-items-center rounded-xl bg-brand-50 text-2xl" aria-hidden>
                  {whyIcons[i]}
                </div>
                <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="rounded-3xl bg-brand-600 px-8 py-16 text-center text-white">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{cta.title}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-brand-100">{cta.subtitle}</p>
          <Link
            href={bookingHref(lang)}
            className="mt-8 inline-block rounded-full bg-white px-8 py-3.5 font-semibold text-brand-700 transition hover:bg-brand-50"
          >
            {cta.button}
          </Link>
        </div>
      </section>
    </>
  );
}
