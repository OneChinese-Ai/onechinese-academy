import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { contactChannels } from "@/content/contact";
import { loadPage } from "@/i18n/page-utils";
import { PageHeader } from "@/components/PageHeader";
import { bookingHref } from "@/components/nav";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang, dict } = await loadPage(params);
  return { title: dict.about.title, description: dict.about.intro, alternates: { canonical: `/${lang}/about` } };
}

const channelIcons = { email: "✉️", line: "💬", facebook: "👍" } as const;

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang, dict } = await loadPage(params);
  const { about } = dict;

  return (
    <>
      <PageHeader title={about.title} />
      <section className="mx-auto max-w-3xl px-6 pt-16 pb-16">
        <p className="text-center text-lg leading-relaxed text-stone-700">{about.intro}</p>
      </section>

      {/* Teacher */}
      <section className="bg-stone-50">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <h2 className="text-center text-3xl font-bold tracking-tight">{about.teacherTitle}</h2>
          <div className="mt-12 flex flex-col items-center gap-10 rounded-3xl bg-white p-8 shadow-sm sm:flex-row sm:items-start sm:p-10">
            {site.teacher.photo ? (
              <Image
                src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${site.teacher.photo}`}
                alt={site.teacher.name}
                width={176}
                height={176}
                className="size-44 shrink-0 rounded-full object-cover"
              />
            ) : (
              <div className="grid size-44 shrink-0 place-items-center rounded-full bg-brand-600 text-7xl font-bold text-white">
                中
              </div>
            )}
            <div className="text-center sm:text-left">
              <h3 className="text-2xl font-bold">{site.teacher.name}</h3>
              <p className="mt-1 font-medium text-brand-600">{about.teacherRole}</p>
              <p className="mt-4 leading-relaxed text-stone-600">{about.teacherBio}</p>
              <Link
                href={bookingHref(lang)}
                className="mt-6 inline-block rounded-full bg-brand-600 px-6 py-3 font-semibold text-white transition hover:bg-brand-700"
              >
                {about.bookCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight">{about.contactTitle}</h2>
          <p className="mt-3 text-stone-600">{about.contactSubtitle}</p>
        </div>
        <div className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-6">
          {contactChannels().map((c) => (
            <a
              key={c.kind}
              href={c.href}
              {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="w-full max-w-xs rounded-2xl border border-stone-200 p-6 text-center transition hover:border-brand-200 hover:shadow-md"
            >
              <div className="text-3xl" aria-hidden>
                {channelIcons[c.kind]}
              </div>
              <div className="mt-3 text-sm text-stone-500">{about[c.kind]}</div>
              <div className="mt-1 font-semibold break-all">{c.value}</div>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
