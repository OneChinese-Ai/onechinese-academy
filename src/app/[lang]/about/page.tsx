import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import type { ReactNode } from "react";
import { contactChannels, type ContactKind } from "@/content/contact";
import { loadPage } from "@/i18n/page-utils";
import { PageHeader } from "@/components/PageHeader";
import { bookingHref } from "@/components/nav";
import { Hanzi } from "@/components/Hanzi";
import { InkMountains } from "@/components/InkMountains";
import { SectionTitle } from "@/components/SectionTitle";
import { TeacherPortrait, teachingMotto } from "@/components/TeacherPortrait";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang, dict } = await loadPage(params);
  return { title: dict.about.title, description: dict.about.intro, alternates: { canonical: `/${lang}/about` } };
}

/** Line icons for the contact channels */
const channelIcons: Record<ContactKind, ReactNode> = {
  email: (
    <g>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="M3.5 7l8.5 6.5L20.5 7" />
    </g>
  ),
  line: (
    <g>
      <path d="M12 4.5c-4.7 0-8.5 3-8.5 6.8 0 3.3 2.9 6 6.9 6.7.6.1.7.3.6.8l-.2 1.4c0 .4.2.6.6.4 2.2-1.2 5.7-3.4 7.3-5.5 1.2-1.2 1.8-2.5 1.8-3.8 0-3.8-3.8-6.8-8.5-6.8Z" />
      <path d="M8 10v3h1.5M11.5 10v3M14 13v-3l2 3v-3" />
    </g>
  ),
  facebook: (
    <g>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M13 20.5v-7h2.2l.3-2.5H13V9.6c0-.8.3-1.3 1.4-1.3h1.2V6.1C15.3 6 14.6 6 13.9 6 12 6 10.8 7.1 10.8 9.2V11H8.7v2.5h2.1v7" />
    </g>
  ),
};

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang, dict } = await loadPage(params);
  const { about } = dict;
  const teacherName = site.teacher.name || about.teacherFallbackName;

  return (
    <>
      <PageHeader title={about.title} />

      {/* Introduction */}
      <section className="relative isolate overflow-hidden bg-paper">
        <InkMountains className="absolute inset-x-0 bottom-0 -z-10 h-[70%] w-full" />
        <div className="reveal mx-auto max-w-3xl px-6 py-20 text-center sm:py-28">
          <Hanzi char="华" className="mx-auto h-14 w-auto fill-brand-600" />
          <p className="font-display mt-8 text-2xl leading-relaxed sm:text-3xl sm:leading-relaxed">{about.intro}</p>
          <div className="rule-gold mx-auto mt-10 w-40" />
        </div>
      </section>

      {/* Teacher */}
      <section className="grain relative isolate overflow-hidden border-y border-gold-500/15 bg-obsidian-900 text-ivory">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_10%_30%,rgb(154_27_43/0.3),transparent_70%)]" />
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-[4fr_6fr] lg:gap-16">
            <TeacherPortrait alt={teacherName} className="reveal" />
            <div className="reveal text-center lg:text-left">
              <span className="eyebrow">{about.teacherTitle}</span>
              <h2 className="text-gold-foil mt-5 pb-1 text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">{teacherName}</h2>
              {site.teacher.name && <p className="mt-3 text-sm font-semibold tracking-wide text-gold-300">{about.teacherRole}</p>}
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ivory/75 lg:mx-0">{about.teacherBio}</p>
              <Link href={bookingHref(lang)} className="btn-gold mt-9">
                {about.bookCta}
              </Link>
            </div>
          </div>

          {/* Teaching approach */}
          <div className="mt-20 border-t border-gold-500/20 pt-16 sm:mt-24 sm:pt-20">
            <header className="reveal mx-auto max-w-2xl text-center">
              <div aria-hidden className="flex items-center justify-center gap-3 sm:gap-4">
                <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold-400/70 sm:w-16" />
                {teachingMotto.map((c) => (
                  <Hanzi key={c} char={c} className="h-9 w-auto fill-gold-300 sm:h-12" />
                ))}
                <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold-400/70 sm:w-16" />
              </div>
              <h2 className="mt-7 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">{about.philosophy.title}</h2>
              <p className="mt-5 leading-relaxed text-ivory/65">{about.philosophy.subtitle}</p>
            </header>
            <ol className="mt-12 grid gap-5 md:grid-cols-3">
              {about.philosophy.items.map((item, i) => (
                <li key={item.title} className="panel-lux reveal p-7 sm:p-8">
                  <span className="text-gold-foil font-display text-5xl font-semibold lining-nums">0{i + 1}</span>
                  <h3 className="font-display mt-5 text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ivory/65">{item.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-20 bg-paper">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <SectionTitle subtitle={about.contactSubtitle}>{about.contactTitle}</SectionTitle>
          <div className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-6">
            {contactChannels().map((c) => (
              <a
                key={c.kind}
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="card-paper reveal w-full max-w-xs p-7 text-center transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgb(67_10_19/0.5)]"
              >
                <span className="mx-auto grid size-14 place-items-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-200/80">
                  <svg viewBox="0 0 24 24" aria-hidden className="size-7" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                    {channelIcons[c.kind]}
                  </svg>
                </span>
                <div className="mt-4 text-sm text-stone-500">{about[c.kind]}</div>
                <div className="font-display mt-1 text-xl font-semibold break-all">{c.value}</div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
