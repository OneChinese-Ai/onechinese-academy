import Link from "next/link";
import { site } from "@/content/site";
import { loadPage } from "@/i18n/page-utils";

const featureIcons = ["📚", "🗣️", "📱", "💡"];

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang, dict } = await loadPage(params);
  const { hero, features, steps, ctaBanner } = dict.home;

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
            <a
              href={site.signupUrl}
              className="rounded-full bg-brand-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand-600/20 transition hover:bg-brand-700"
            >
              {hero.primaryCta}
            </a>
            <Link
              href={`/${lang}/courses`}
              className="rounded-full border border-stone-300 bg-white px-7 py-3.5 font-semibold transition hover:border-stone-400"
            >
              {hero.secondaryCta}
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">{features.title}</h2>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.items.map((item, i) => (
            <div key={item.title} className="rounded-2xl border border-stone-200 p-6 transition hover:shadow-md">
              <div className="grid size-12 place-items-center rounded-xl bg-brand-50 text-2xl" aria-hidden>
                {featureIcons[i]}
              </div>
              <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Steps */}
      <section className="bg-stone-50">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">{steps.title}</h2>
          <ol className="mt-14 grid gap-8 md:grid-cols-3">
            {steps.items.map((step, i) => (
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

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="rounded-3xl bg-brand-600 px-8 py-16 text-center text-white">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{ctaBanner.title}</h2>
          <p className="mt-4 text-lg text-brand-100">{ctaBanner.subtitle}</p>
          <a
            href={site.signupUrl}
            className="mt-8 inline-block rounded-full bg-white px-8 py-3.5 font-semibold text-brand-700 transition hover:bg-brand-50"
          >
            {ctaBanner.button}
          </a>
        </div>
      </section>
    </>
  );
}
