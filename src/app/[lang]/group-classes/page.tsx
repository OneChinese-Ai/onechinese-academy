import type { Metadata } from "next";
import { site } from "@/content/site";
import { loadPage } from "@/i18n/page-utils";
import type { ReactNode } from "react";
import { PageHeader } from "@/components/PageHeader";
import { InkMountains } from "@/components/InkMountains";
import { photos } from "@/components/photos";

/** Line icons for the three points: small group, levels, lower fee */
const pointIcons: ReactNode[] = [
  <g key="group">
    <circle cx="9" cy="9" r="3" />
    <path d="M3 19.5c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" />
    <circle cx="17" cy="8" r="2.5" />
    <path d="M16.5 13.6c2.6.2 4.5 2 4.5 4.9" />
  </g>,
  <path key="levels" d="M4 19.5h4v-5H4Zm6 0h4v-9h-4Zm6 0h4v-14h-4Z" />,
  <g key="fee">
    <circle cx="12" cy="12" r="8.5" />
    <path d="M14.6 9.4c-.4-.9-1.4-1.5-2.6-1.5-1.5 0-2.6.8-2.6 2s1 1.7 2.6 2.1 2.7.9 2.7 2.1-1.2 2-2.7 2c-1.2 0-2.2-.6-2.6-1.5M12 6.2v1.7M12 16.1v1.7" />
  </g>,
];

export async function generateMetadata({ params }: PageProps<"/[lang]/group-classes">): Promise<Metadata> {
  const { lang, dict } = await loadPage(params);
  return {
    title: dict.group.title,
    description: dict.group.subtitle,
    alternates: { canonical: `/${lang}/group-classes` },
  };
}

export default async function GroupClassesPage({ params }: PageProps<"/[lang]/group-classes">) {
  const { dict } = await loadPage(params);
  const g = dict.group;
  const email = site.contact.email;

  return (
    <>
      <PageHeader title={g.title} subtitle={g.subtitle} photo={photos.group} />
      <section className="relative isolate overflow-hidden bg-paper">
        <InkMountains className="absolute inset-x-0 bottom-0 -z-10 h-[60%] w-full" />
        <div className="mx-auto max-w-4xl px-6 py-20 sm:py-28">
          <div className="card-paper reveal p-8 text-center sm:p-14">
            <span className="inline-block rounded-full bg-brand-600 px-4 py-1.5 text-sm font-semibold tracking-wide text-white">{g.badge}</span>
            <p className="font-display mx-auto mt-7 max-w-2xl text-2xl leading-relaxed sm:text-3xl">{g.desc}</p>
            <ul className="mx-auto mt-10 grid gap-4 text-left sm:grid-cols-3 sm:text-center">
              {g.points.map((pt, i) => (
                <li key={pt} className="flex items-center gap-4 rounded-2xl border border-gold-500/25 bg-paper p-5 sm:flex-col sm:gap-3">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-200/80">
                    <svg viewBox="0 0 24 24" aria-hidden className="size-6" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                      {pointIcons[i % pointIcons.length]}
                    </svg>
                  </span>
                  <span className="text-sm leading-relaxed text-stone-700">{pt}</span>
                </li>
              ))}
            </ul>
            {email && (
              <a href={`mailto:${email}?subject=${encodeURIComponent(g.emailSubject)}`} className="btn-brand mt-10">
                {g.cta}
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
