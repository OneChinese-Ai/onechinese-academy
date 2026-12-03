import type { Metadata } from "next";
import { site } from "@/content/site";
import { loadPage } from "@/i18n/page-utils";
import { PageHeader } from "@/components/PageHeader";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang, dict } = await loadPage(params);
  return { title: dict.about.title, description: dict.about.intro, alternates: { canonical: `/${lang}/about` } };
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { dict } = await loadPage(params);
  const { about } = dict;

  const channels = [
    { label: about.email, value: site.contact.email, href: `mailto:${site.contact.email}`, icon: "✉️" },
    { label: about.line, value: site.contact.lineId, href: site.contact.lineUrl, icon: "💬" },
    { label: about.facebook, value: "OneChinese", href: site.contact.facebookUrl, icon: "👍" },
  ];

  return (
    <>
      <PageHeader title={about.title} />
      <section className="mx-auto max-w-3xl px-6 pb-16">
        <p className="text-lg leading-relaxed text-stone-700">{about.intro}</p>
        <div className="mt-10 rounded-2xl border-l-4 border-brand-600 bg-brand-50 p-6">
          <h2 className="font-semibold text-brand-700">{about.missionTitle}</h2>
          <p className="mt-2 text-stone-700">{about.mission}</p>
        </div>
      </section>

      <section className="bg-stone-50">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-center text-3xl font-bold tracking-tight">{about.valuesTitle}</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {about.values.map((v) => (
              <div key={v.title} className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-stone-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight">{about.contactTitle}</h2>
          <p className="mt-3 text-stone-600">{about.contactSubtitle}</p>
        </div>
        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-3">
          {channels.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="rounded-2xl border border-stone-200 p-6 text-center transition hover:border-brand-200 hover:shadow-md"
            >
              <div className="text-3xl" aria-hidden>
                {c.icon}
              </div>
              <div className="mt-3 text-sm text-stone-500">{c.label}</div>
              <div className="mt-1 font-semibold break-all">{c.value}</div>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
