import Link from "next/link";
import type { ReactNode } from "react";
import { loadPage } from "@/i18n/page-utils";
import { site } from "@/content/site";
import { bookingHref } from "@/components/nav";
import { Hanzi } from "@/components/Hanzi";
import { TiltCard } from "@/components/TiltCard";
import { Hero3D } from "@/components/hero3d/Hero3D";
import { HeroEmblem } from "@/components/hero3d/HeroEmblem";
import type { GlyphChar } from "@/components/hero3d/glyphs";

/** Thin gold line icons for the "why" list */
const whyIcons: ReactNode[] = [
  <g key="target">
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="4.5" />
    <circle cx="12" cy="12" r="0.8" fill="currentColor" />
    <path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3" />
  </g>,
  <g key="voice">
    <path d="M4 5.5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-7.5L8 20.5v-4H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Z" />
    <path d="M8 9.5h8M8 12.5h5" />
  </g>,
  <g key="calendar">
    <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" />
    <path d="M3.5 9.5h17M8 3v4M16 3v4M8 13.5h2M14 13.5h2M8 16.5h2" />
  </g>,
  <g key="idea">
    <path d="M9 17.5h6M10 20.5h4M12 3a6 6 0 0 0-3.6 10.8c.4.3.6.8.6 1.2h6c0-.4.2-.9.6-1.2A6 6 0 0 0 12 3Z" />
  </g>,
];

const motto: GlyphChar[] = ["学", "无", "止", "境"];

function Diamond({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`inline-block size-1.5 rotate-45 bg-gold-400 ${className}`} />;
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang, dict } = await loadPage(params);
  const { hero, services, why, cta } = dict.home;
  const nf = new Intl.NumberFormat(lang);
  const pkg = site.booking.package;
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  const serviceCards: { title: string; desc: string; href: string; char: GlyphChar; badge: string | null; featured: boolean }[] = [
    { ...services.private, href: `/${lang}/private-lessons`, char: "一", badge: null, featured: true },
    { ...services.group, href: `/${lang}/group-classes`, char: "学", badge: dict.common.comingSoon, featured: false },
    { ...services.apps, href: `/${lang}/apps`, char: "语", badge: null, featured: false },
  ];

  return (
    <div className="bg-obsidian-950 text-ivory">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="grain relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col overflow-hidden bg-obsidian-950">
        {/* night pavilion scene: the backdrop the 3D artwork floats in front of */}
        <picture className="absolute inset-x-0 top-0 -z-20 block h-[56svh] [mask-image:linear-gradient(to_bottom,black_58%,transparent)] lg:inset-0 lg:h-auto lg:[mask-image:none]">
          <source media="(min-width: 1024px)" srcSet={`${base}/brand/hero-pavilion.webp`} />
          <img
            src={`${base}/brand/hero-pavilion-mobile.webp`}
            alt=""
            fetchPriority="high"
            decoding="async"
            className="size-full object-cover object-[70%_50%] lg:object-right"
          />
        </picture>
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[56svh] lg:inset-0 lg:h-auto">
          <Hero3D>
            <HeroEmblem className="absolute top-1/2 left-1/2 w-[min(94vw,50svh)] -translate-x-1/2 -translate-y-1/2 lg:right-[3%] lg:left-auto lg:w-[min(47vw,88svh)] lg:translate-x-0" />
          </Hero3D>
        </div>
        {/* keeps the text readable over the artwork */}
        <div
          aria-hidden
          className="absolute inset-x-0 top-[40svh] -z-10 h-[16svh] bg-gradient-to-t from-obsidian-950 to-transparent lg:inset-0 lg:h-auto lg:bg-gradient-to-r lg:from-obsidian-950 lg:from-15% lg:via-obsidian-950/60 lg:via-40% lg:to-transparent lg:to-60%"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-6 pt-[54svh] pb-12 lg:justify-center lg:py-20">
          <div className="max-w-2xl">
            <span className="eyebrow">{hero.badge}</span>
            <h1 className="mt-6 text-[2.5rem] leading-[1.18] font-semibold tracking-tight sm:text-6xl xl:text-7xl">
              <span className="block">{hero.title}</span>
              <span className="text-gold-foil block pb-3">{hero.titleAccent}</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ivory/65 sm:text-lg">{hero.subtitle}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href={bookingHref(lang)} className="btn-gold group">
                {hero.primaryCta}
                <Arrow />
              </Link>
              <Link href={`/${lang}/private-lessons`} className="btn-ghost">
                {hero.secondaryCta}
              </Link>
            </div>
          </div>
        </div>

        {/* signature strip */}
        <div className="relative z-10 border-t border-white/[0.07] bg-obsidian-950/40 backdrop-blur-sm">
          <ul className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 tracking-lux px-6 py-5 text-xs font-medium text-ivory/55 sm:gap-x-8">
            {why.items.map((item, i) => (
              <li key={item.title} className="flex items-center gap-x-6 sm:gap-x-8">
                {i > 0 && <Diamond className="opacity-70" />}
                {item.title}
              </li>
            ))}
            <li className="ml-auto hidden items-center gap-3 text-gold-300/80 lg:flex">
              {hero.scroll}
              <span className="relative h-8 w-px overflow-hidden bg-white/15">
                <span className="animate-float absolute inset-x-0 top-0 h-3 bg-gold-300" />
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* ── Motto band ───────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-y border-gold-500/15 bg-obsidian-900 py-12">
        <div aria-hidden className="animate-marquee flex w-max items-center">
          {[0, 1].map((half) => (
            <div key={half} className="flex items-center">
              {[0, 1, 2].map((rep) => (
                <div key={rep} className="flex items-center gap-6 pr-6 sm:gap-10 sm:pr-10">
                  {motto.map((char) => (
                    <Hanzi
                      key={char}
                      char={char}
                      outline={rep % 2 === 1}
                      className={`h-16 w-auto sm:h-24 ${rep % 2 === 1 ? "stroke-gold-300/80" : "fill-gold-300/90"}`}
                    />
                  ))}
                  <Diamond className="mx-4 size-2.5" />
                </div>
              ))}
            </div>
          ))}
        </div>
        <p className="mt-8 px-6 text-center text-sm tracking-wide text-ivory/55">
          <span className="font-display text-lg text-gold-200 italic">{dict.home.motto.pinyin}</span>
          <span className="mx-3 text-gold-500">—</span>
          {dict.home.motto.meaning}
        </p>
        {/* fade the band out at the edges */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-obsidian-900 to-transparent sm:w-48" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-obsidian-900 to-transparent sm:w-48" />
      </section>

      {/* ── Services ─────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-6 py-28 sm:py-36">
        <header className="reveal max-w-2xl">
          <span className="eyebrow">{services.eyebrow}</span>
          <h2 className="mt-5 text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">{services.title}</h2>
        </header>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {serviceCards.map((s, i) => (
            <TiltCard key={s.href} className="reveal">
              <Link href={s.href} className="panel-lux group flex h-full min-h-[24rem] flex-col p-8 [transform-style:preserve-3d] sm:p-9">
                {/* clipped backdrop: glow + oversized character */}
                <span aria-hidden className="absolute inset-0 overflow-hidden rounded-[inherit]">
                  {s.featured && (
                    <span className="absolute inset-0 bg-[radial-gradient(90%_70%_at_100%_0%,rgb(154_27_43/0.55),transparent_70%)]" />
                  )}
                  <Hanzi char={s.char} className="absolute -right-10 -bottom-14 h-64 w-auto fill-gold-200/[0.05] transition duration-700 group-hover:fill-gold-200/[0.09]" />
                </span>

                <span className="lift-1 flex items-center justify-between">
                  <span className="font-display text-lg tracking-[0.2em] text-gold-300/80">0{i + 1}</span>
                  {s.badge && (
                    <span className="rounded-full border border-gold-400/40 bg-gold-400/10 px-3 py-1 text-[0.7rem] font-semibold tracking-wider text-gold-200">
                      {s.badge}
                    </span>
                  )}
                </span>

                <span className="lift-2 mt-10 grid size-16 place-items-center rounded-full border border-gold-400/40 bg-gradient-to-br from-gold-300/15 to-transparent shadow-[0_0_40px_-8px_rgb(211_174_104/0.5)]">
                  <Hanzi char={s.char} className="h-8 w-auto fill-gold-200" />
                </span>

                <h3 className="font-display lift-1 mt-8 text-3xl font-semibold">{s.title}</h3>
                <p className="lift-1 mt-3 flex-1 leading-relaxed text-ivory/60">{s.desc}</p>
                <span className="lift-1 mt-8 inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-gold-300">
                  {dict.common.learnMore}
                  <Arrow />
                </span>
              </Link>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* ── Why one-on-one ───────────────────────────────────────────────── */}
      <section className="grain relative isolate border-y border-gold-500/15 bg-obsidian-900">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(50%_80%_at_0%_100%,rgb(154_27_43/0.22),transparent_70%)]"
        />
        <div className="mx-auto max-w-7xl px-6 py-28 sm:py-36">
          <header className="reveal mx-auto max-w-2xl text-center">
            <span className="eyebrow after:h-px after:w-10 after:bg-gradient-to-l after:from-transparent after:to-gold-400 after:content-['']">
              {why.eyebrow}
            </span>
            <h2 className="mt-5 text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">{why.title}</h2>
          </header>
          <div className="mt-20 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-white/[0.08]">
            {why.items.map((item, i) => (
              <div key={item.title} className="reveal lg:px-9 lg:first:pl-0 lg:last:pr-0">
                <div className="flex items-center justify-between">
                  <svg viewBox="0 0 24 24" aria-hidden className="size-10 text-gold-300" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                    {whyIcons[i]}
                  </svg>
                  <span className="text-gold-foil font-display text-5xl font-semibold opacity-60">0{i + 1}</span>
                </div>
                <div className="mt-7 h-px w-full bg-gradient-to-r from-gold-400/60 to-transparent" />
                <h3 className="font-display mt-7 text-2xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Courses, set like a menu ─────────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-6 py-28 sm:py-36">
        <header className="reveal text-center">
          <span className="eyebrow after:h-px after:w-10 after:bg-gradient-to-l after:from-transparent after:to-gold-400 after:content-['']">
            {dict.home.courses.eyebrow}
          </span>
          <h2 className="mt-5 text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">{dict.private.coursesTitle}</h2>
        </header>
        <ul className="mt-14 border-y border-white/10">
          {site.courses.map((c) => (
            <li key={c.id} className="reveal border-b border-white/[0.07] last:border-b-0">
              <Link href={bookingHref(lang)} className="group flex flex-col gap-2 py-7 transition-colors sm:flex-row sm:items-baseline sm:gap-5">
                <div className="sm:max-w-md">
                  <h3 className="font-display text-2xl font-semibold transition-colors group-hover:text-gold-200">{c.name[lang]}</h3>
                  <p className="mt-1 text-sm text-ivory/50">{c.desc[lang]}</p>
                </div>
                <span aria-hidden className="hidden flex-1 translate-y-[-0.3em] border-b border-dotted border-gold-500/35 sm:block" />
                <p className="shrink-0 whitespace-nowrap">
                  <span className="text-gold-foil font-display text-4xl font-semibold">{nf.format(c.price)}</span>
                  <span className="ml-2 text-xs tracking-wider text-ivory/50">{dict.private.perHour}</span>
                </p>
              </Link>
            </li>
          ))}
        </ul>
        <div className="panel-lux reveal mt-10 flex flex-col gap-5 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <div>
            <h3 className="font-display text-2xl font-semibold text-gold-200">{dict.private.packageTitle}</h3>
            <p className="mt-1.5 text-sm text-ivory/55">{dict.private.packageDesc}</p>
          </div>
          <div className="shrink-0 sm:text-right">
            <p className="whitespace-nowrap">
              <span className="text-gold-foil font-display text-4xl font-semibold">{nf.format(pkg.price)}</span>
              <span className="ml-2 text-xs tracking-wider text-ivory/50">{dict.common.baht}</span>
            </p>
            <p className="mt-1 text-xs font-medium tracking-wide text-gold-300">
              {dict.private.packageSave.replace("{save}", nf.format(pkg.hours * site.courses[0].price - pkg.price))}
            </p>
          </div>
        </div>
      </section>

      {/* ── Call to action ───────────────────────────────────────────────── */}
      <section className="px-6 pb-28 sm:pb-36">
        <div className="grain reveal relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-gold-500/30 bg-[radial-gradient(120%_150%_at_0%_0%,#8a1626,#33080f_50%,#0d0b0a_90%)] px-8 py-24 text-center shadow-[0_40px_120px_-40px_rgb(154_27_43/0.7)] sm:py-28">
          <svg viewBox="-300 -300 600 600" aria-hidden className="absolute top-1/2 left-1/2 -z-10 w-[min(120vw,60rem)] -translate-x-1/2 -translate-y-1/2 fill-none stroke-gold-300/15">
            <circle r="140" />
            <circle r="200" strokeDasharray="2 10" />
            <circle r="262" />
            <ellipse rx="290" ry="110" transform="rotate(-20)" />
          </svg>
          <span className="eyebrow after:h-px after:w-10 after:bg-gradient-to-l after:from-transparent after:to-gold-400 after:content-['']">
            {cta.eyebrow}
          </span>
          <h2 className="text-gold-foil mx-auto mt-6 max-w-3xl pb-2 text-4xl leading-tight font-semibold tracking-tight sm:text-6xl">{cta.title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ivory/70">{cta.subtitle}</p>
          <Link href={bookingHref(lang)} className="btn-gold group mt-10">
            {cta.button}
            <Arrow />
          </Link>
        </div>
      </section>
    </div>
  );
}
