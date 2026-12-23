import Link from "next/link";
import type { ReactNode } from "react";
import { loadPage } from "@/i18n/page-utils";
import { site } from "@/content/site";
import { bookingHref } from "@/components/nav";
import { Hanzi } from "@/components/Hanzi";
import { TiltCard } from "@/components/TiltCard";
import { Hero3D } from "@/components/hero3d/Hero3D";
import { HeroEmblem } from "@/components/hero3d/HeroEmblem";
import { InkMountains } from "@/components/InkMountains";
import { TeacherPortrait } from "@/components/TeacherPortrait";
import { appPhoto, inkStyle, photos, photoStyle, type Photo } from "@/components/photos";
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

/** Line icons for the service cards */
const serviceIcons = {
  private: (
    <g>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5" />
    </g>
  ),
  group: (
    <g>
      <circle cx="9" cy="9" r="3" />
      <path d="M3 19.5c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" />
      <circle cx="17" cy="8" r="2.5" />
      <path d="M16.5 13.6c2.6.2 4.5 2 4.5 4.9" />
    </g>
  ),
  study: <path d="M12 6.5C10.5 5 8 4.5 4 4.5v13c4 0 6.5.5 8 2 1.5-1.5 4-2 8-2v-13c-4 0-6.5.5-8 2Zm0 0v13" />,
  game: (
    <g>
      <path d="M7 8h10a4.5 4.5 0 0 1 4.4 5.5l-.6 2.6a2.4 2.4 0 0 1-4.2 1L15 15.5H9l-1.6 1.6a2.4 2.4 0 0 1-4.2-1l-.6-2.6A4.5 4.5 0 0 1 7 8Z" />
      <path d="M8 10.5v3M6.5 12h3" />
      <circle cx="15.5" cy="11" r="0.6" fill="currentColor" />
      <circle cx="17.5" cy="13" r="0.6" fill="currentColor" />
    </g>
  ),
  prep: (
    <g>
      <rect x="3.5" y="4.5" width="17" height="11.5" rx="1.2" />
      <path d="M12 2.5v2M7.5 8.5h5M7.5 11.5h9M12 16v2.5M8.5 20.5l3.5-2 3.5 2" />
    </g>
  ),
} satisfies Record<string, ReactNode>;

/** Icon for the service card of each app in `site.apps` (anything not listed gets the last entry) */
const appIcon: Record<string, ReactNode> = { lingxi: serviceIcons.study, beike: serviceIcons.prep, default: serviceIcons.game };

/** Width of an app's service card on desktop (a row of six columns), by how many apps there are */
const appSpans: Record<number, string> = { 1: "lg:col-span-6", 2: "lg:col-span-3", 3: "lg:col-span-2" };

/** Picture and character for each course card (courses not listed get the last entry) */
const courseArt: Record<string, { char: GlyphChar; photo: Photo }> = {
  hsk: { char: "考", photo: photos.hsk },
  hsk2: { char: "级", photo: photos.hsk2 },
  business: { char: "商", photo: photos.business },
  travel: { char: "旅", photo: photos.travel },
  daily: { char: "话", photo: photos.daily },
  default: { char: "文", photo: photos.hsk },
};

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
  const { hero, services, why, teacher, cta } = dict.home;
  const nf = new Intl.NumberFormat(lang);
  const pkg = site.booking.package;
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  type ServiceCard = { title: string; desc: string; href: string; external: boolean; label: string; icon: ReactNode; photo: Photo; badge: string | null; span: string };
  // Desktop: lessons share the first row, apps the second. Phones (two columns): with an odd number of cards
  // the first one, private lessons, takes a full row so none is left alone.
  const oddCount = (2 + site.apps.length) % 2 === 1;
  const appSpan = appSpans[site.apps.length] ?? "lg:col-span-2";
  const serviceCards: ServiceCard[] = [
    { ...services.private, href: `/${lang}/private-lessons`, external: false, label: dict.common.learnMore, icon: serviceIcons.private, photo: photos.private, badge: null, span: `${oddCount ? "col-span-2 " : ""}lg:col-span-3` },
    { ...services.group, href: `/${lang}/group-classes`, external: false, label: dict.common.learnMore, icon: serviceIcons.group, photo: photos.group, badge: dict.common.comingSoon, span: "lg:col-span-3" },
    ...site.apps.map((app): ServiceCard => ({
      title: app.name,
      desc: app.text[lang].tagline,
      href: app.links.web || `/${lang}/apps`,
      external: Boolean(app.links.web),
      label: app.links.web ? dict.apps.web : dict.common.learnMore,
      icon: appIcon[app.id] ?? appIcon.default,
      photo: appPhoto(app.id),
      badge: null,
      span: appSpan,
    })),
  ];
  // The package tile fills whatever is left of the last row of course cards.
  const courseCount = site.courses.length;
  const packageSpan = `${courseCount % 2 === 0 ? "sm:col-span-2" : ""} ${["lg:col-span-3", "lg:col-span-2", "lg:col-span-1"][courseCount % 3]}`;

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
              <li key={item.title} className="flex items-center gap-2.5">
                <svg viewBox="0 0 24 24" aria-hidden className="size-[1.15rem] shrink-0 text-gold-300" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                  {whyIcons[i]}
                </svg>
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

      {/* ── Services ─────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:py-28">
        <header className="reveal max-w-2xl">
          <span className="eyebrow">{services.eyebrow}</span>
          <h2 className="mt-5 text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">{services.title}</h2>
        </header>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-6">
          {serviceCards.map((s) => {
            const body = (
              <>
                {/* clipped backdrop: the card's picture, shaded under the text */}
                <span aria-hidden className="absolute inset-0 overflow-hidden rounded-[inherit]">
                  <span className="card-photo absolute inset-0" style={photoStyle(s.photo)} />
                  <span className="card-shade-cover absolute inset-0" style={inkStyle(s.photo)} />
                </span>

                <span className="lift-2 flex items-start justify-between gap-2">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full border border-gold-300/60 bg-black/45 shadow-[0_0_40px_-8px_rgb(211_174_104/0.5)] backdrop-blur-sm sm:size-14">
                    <svg viewBox="0 0 24 24" aria-hidden className="size-6 text-gold-200 sm:size-7" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                      {s.icon}
                    </svg>
                  </span>
                  {s.badge && (
                    <span className="rounded-full border border-gold-300/60 bg-black/55 px-2.5 py-1 text-[0.65rem] font-semibold tracking-wider whitespace-nowrap text-gold-100 backdrop-blur-sm">
                      {s.badge}
                    </span>
                  )}
                </span>

                <h3 className="font-display lift-1 mt-6 text-xl font-semibold [text-shadow:0_1px_14px_rgb(0_0_0/0.55)] sm:text-2xl">{s.title}</h3>
                <p className="lift-1 mt-2 flex-1 text-sm leading-relaxed text-ivory/80">{s.desc}</p>
                <span className="lift-1 mt-6 inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-gold-300">
                  {s.label}
                  <Arrow />
                </span>
              </>
            );
            const cls = "panel-lux group flex h-full flex-col p-5 [transform-style:preserve-3d] sm:p-7";
            return (
              <TiltCard key={s.href} className={`reveal ${s.span}`}>
                {s.external ? (
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={cls}>
                    {body}
                  </a>
                ) : (
                  <Link href={s.href} className={cls}>
                    {body}
                  </Link>
                )}
              </TiltCard>
            );
          })}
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

      {/* ── Why one-on-one: light, over ink-wash mountains ───────────────── */}
      <section className="relative isolate overflow-hidden bg-paper text-ink">
        <InkMountains className="absolute inset-x-0 bottom-0 -z-10 h-[70%] w-full" />
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
          <header className="reveal mx-auto max-w-2xl text-center">
            <span className="eyebrow on-light after:h-px after:w-10 after:bg-gradient-to-l after:from-transparent after:to-gold-500 after:content-['']">
              {why.eyebrow}
            </span>
            <h2 className="mt-5 text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">{why.title}</h2>
            {/* brush stroke */}
            <svg viewBox="0 0 240 14" aria-hidden className="mx-auto mt-3 h-3.5 w-52 fill-brand-600">
              <path d="M3 9.5C38 3.5 92 1.8 138 3.2c36 1.1 70 3.4 99 7.3-31-1.6-64-2.4-99-2.2C92 8.6 42 10 6 12.6 2.4 12.9 0.8 10 3 9.5Z" />
            </svg>
          </header>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {why.items.map((item, i) => (
              <div
                key={item.title}
                className="reveal flex gap-5 rounded-3xl border border-gold-500/25 bg-white/75 p-6 shadow-[0_24px_50px_-32px_rgb(67_10_19/0.45)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgb(67_10_19/0.5)] sm:block sm:p-7"
              >
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-200/70">
                  <svg viewBox="0 0 24 24" aria-hidden className="size-7" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                    {whyIcons[i]}
                  </svg>
                </span>
                <div>
                  <h3 className="font-display text-2xl font-semibold sm:mt-6">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-600 sm:mt-2.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Teacher: arched portrait on obsidian ─────────────────────────── */}
      <section className="grain relative isolate overflow-hidden bg-obsidian-900 text-ivory">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(50%_70%_at_14%_55%,rgb(154_27_43/0.32),transparent_70%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 sm:py-32 lg:grid-cols-[5fr_6fr] lg:gap-20">
          <TeacherPortrait alt={site.teacher.name || dict.about.teacherFallbackName} motto className="reveal" />
          <div className="reveal">
            <span className="eyebrow">{teacher.eyebrow}</span>
            <h2 className="text-gold-foil mt-5 pb-1 text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">{teacher.title}</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/75">{teacher.body}</p>
            <ul className="mt-10 grid max-w-xl grid-cols-3 gap-5 border-y border-gold-500/20 py-7">
              {teacher.facts.map((fact) => (
                <li key={fact.label}>
                  <div className="text-gold-foil font-display text-2xl leading-tight font-semibold whitespace-nowrap lining-nums sm:text-4xl">{fact.value}</div>
                  <div className="mt-2 text-xs leading-snug text-ivory/60 sm:text-sm">{fact.label}</div>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href={bookingHref(lang)} className="btn-gold">
                {dict.nav.cta}
              </Link>
              <Link href={`/${lang}/about`} className="btn-ghost">
                {teacher.more}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Courses: picture cards ───────────────────────────────────────── */}
      <section className="border-t border-gold-500/20 bg-paper text-ink">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
          <header className="reveal flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="eyebrow on-light">{dict.home.courses.eyebrow}</span>
              <h2 className="mt-5 text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">{dict.private.coursesTitle}</h2>
            </div>
            <Link
              href={`/${lang}/private-lessons`}
              className="group inline-flex items-center gap-2.5 rounded-full border border-ink/25 px-6 py-3 text-sm font-semibold transition hover:border-brand-600 hover:text-brand-600"
            >
              {dict.common.learnMore}
              <Arrow />
            </Link>
          </header>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {site.courses.map((c) => {
              const art = courseArt[c.id] ?? courseArt.default;
              return (
                <Link
                  key={c.id}
                  href={bookingHref(lang)}
                  className="reveal group relative isolate flex min-h-[15.5rem] sm:min-h-[19rem] flex-col justify-end overflow-hidden rounded-3xl p-7 text-ivory shadow-[0_30px_60px_-30px_rgb(67_10_19/0.75)]"
                  style={{ backgroundColor: art.photo.ink }}
                >
                  <span aria-hidden className="card-photo absolute inset-0 -z-20 transition duration-700 group-hover:scale-105" style={photoStyle(art.photo)} />
                  <span aria-hidden className="card-shade-bottom absolute inset-0 -z-10" style={inkStyle(art.photo)} />
                  <Hanzi char={art.char} className="absolute top-4 left-6 h-11 w-auto fill-gold-200 sm:top-5 sm:h-16 drop-shadow-[0_4px_14px_rgb(0_0_0/0.55)] transition duration-500 group-hover:scale-105" />
                  <h3 className="font-display text-2xl font-semibold [text-shadow:0_1px_14px_rgb(0_0_0/0.5)]">{c.name[lang]}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ivory/80 [text-shadow:0_1px_10px_rgb(0_0_0/0.5)]">{c.desc[lang]}</p>
                  <div className="mt-5 flex items-end justify-between border-t border-gold-300/25 pt-4">
                    <p className="whitespace-nowrap">
                      <span className="text-gold-foil font-display text-4xl font-semibold">{nf.format(c.price)}</span>
                      <span className="ml-2 text-xs tracking-wider text-ivory/60">{dict.private.perHour}</span>
                    </p>
                    <span className="grid size-10 place-items-center rounded-full border border-gold-300/50 text-gold-200 transition group-hover:bg-gold-300 group-hover:text-obsidian-950">
                      <Arrow />
                    </span>
                  </div>
                </Link>
              );
            })}
            {/* package */}
            <Link
              href={bookingHref(lang)}
              className={`reveal group relative isolate flex min-h-[15.5rem] sm:min-h-[19rem] flex-col justify-end overflow-hidden rounded-3xl border border-gold-500/60 bg-gradient-to-br from-gold-100 via-[#fbf3df] to-white p-7 shadow-[0_30px_60px_-34px_rgb(148_112_47/0.7)] ${packageSpan}`}
            >
              <span aria-hidden className="card-photo absolute inset-0 -z-20 transition duration-700 group-hover:scale-105" style={photoStyle(photos.package)} />
              <span aria-hidden className="card-shade-bottom absolute inset-0 -z-10" style={inkStyle(photos.package)} />
              <span className="absolute top-6 left-7 rounded-full bg-brand-600 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white">
                {dict.private.packageSave.replace("{save}", nf.format(pkg.hours * site.courses[0].price - pkg.price))}
              </span>
              <h3 className="font-display text-2xl font-semibold">{dict.private.packageTitle}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{dict.private.packageDesc}</p>
              <div className="mt-5 flex items-end justify-between border-t border-gold-500/40 pt-4">
                <p className="whitespace-nowrap">
                  <span className="font-display text-4xl font-semibold text-brand-600">{nf.format(pkg.price)}</span>
                  <span className="ml-2 text-xs tracking-wider text-stone-500">{dict.common.baht}</span>
                </p>
                <span className="grid size-10 place-items-center rounded-full border border-brand-600/50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                  <Arrow />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Call to action ───────────────────────────────────────────────── */}
      <section className="bg-paper px-6 pb-24 sm:pb-32">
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
