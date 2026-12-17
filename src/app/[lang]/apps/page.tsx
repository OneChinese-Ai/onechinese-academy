import type { Metadata } from "next";
import { site } from "@/content/site";
import { loadPage } from "@/i18n/page-utils";
import { PageHeader } from "@/components/PageHeader";

export async function generateMetadata({ params }: PageProps<"/[lang]/apps">): Promise<Metadata> {
  const { lang, dict } = await loadPage(params);
  return { title: dict.apps.title, description: dict.apps.subtitle, alternates: { canonical: `/${lang}/apps` } };
}

export default async function AppsPage({ params }: PageProps<"/[lang]/apps">) {
  const { lang, dict } = await loadPage(params);
  const a = dict.apps;

  return (
    <>
      <PageHeader title={a.title} subtitle={a.subtitle} />
      <section className="mx-auto grid max-w-5xl gap-6 px-6 pt-16 pb-24 md:grid-cols-2">
        {site.apps.map((app) => {
          const text = app.text[lang];
          const links = (
            [
              ["ios", a.ios],
              ["android", a.android],
              ["web", a.web],
            ] as const
          ).filter(([key]) => app.links[key]);

          return (
            <article key={app.id} className="flex flex-col rounded-3xl border border-stone-200 p-8">
              <div className="flex items-center gap-4">
                <span
                  className={`grid size-16 shrink-0 place-items-center rounded-2xl text-3xl font-bold text-white shadow-sm ${app.color}`}
                  aria-hidden
                >
                  {app.icon}
                </span>
                <div>
                  <h2 className="text-2xl font-bold">{app.name}</h2>
                  <p className="text-sm font-medium text-brand-600">{text.tagline}</p>
                </div>
              </div>
              <p className="mt-6 flex-1 text-stone-600">{text.desc}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {links.length > 0 ? (
                  links.map(([key, label]) => (
                    <a
                      key={key}
                      href={app.links[key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-700"
                    >
                      {label}
                    </a>
                  ))
                ) : (
                  <span className="rounded-full bg-stone-100 px-5 py-2.5 text-sm font-medium text-stone-500">
                    {dict.common.comingSoon}
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </section>
    </>
  );
}
