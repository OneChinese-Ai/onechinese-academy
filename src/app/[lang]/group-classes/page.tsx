import type { Metadata } from "next";
import { site } from "@/content/site";
import { loadPage } from "@/i18n/page-utils";
import { PageHeader } from "@/components/PageHeader";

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
      <PageHeader title={g.title} subtitle={g.subtitle} />
      <section className="mx-auto max-w-3xl px-6 pt-16 pb-24">
        <div className="rounded-3xl border border-stone-200 p-8 text-center sm:p-12">
          <span className="inline-block rounded-full bg-gold-400 px-3 py-1 text-sm font-semibold text-ink">{g.badge}</span>
          <p className="mx-auto mt-6 max-w-xl text-lg text-stone-700">{g.desc}</p>
          <ul className="mx-auto mt-8 grid max-w-xl gap-3 text-left sm:grid-cols-3 sm:text-center">
            {g.points.map((pt) => (
              <li key={pt} className="rounded-xl bg-stone-50 p-4 text-sm text-stone-700">
                {pt}
              </li>
            ))}
          </ul>
          {email && (
            <a
              href={`mailto:${email}?subject=${encodeURIComponent(g.emailSubject)}`}
              className="mt-10 inline-block rounded-full bg-brand-600 px-7 py-3.5 font-semibold text-white transition hover:bg-brand-700"
            >
              {g.cta}
            </a>
          )}
        </div>
      </section>
    </>
  );
}
