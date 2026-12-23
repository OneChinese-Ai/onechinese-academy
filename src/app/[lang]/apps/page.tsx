import type { Metadata } from "next";
import { site } from "@/content/site";
import { loadPage } from "@/i18n/page-utils";
import { PageHeader } from "@/components/PageHeader";
import { InkMountains } from "@/components/InkMountains";
import { appPhoto, inkStyle, photos, photoStyle } from "@/components/photos";

export async function generateMetadata({ params }: PageProps<"/[lang]/apps">): Promise<Metadata> {
  const { lang, dict } = await loadPage(params);
  return { title: dict.apps.title, description: dict.apps.subtitle, alternates: { canonical: `/${lang}/apps` } };
}

export default async function AppsPage({ params }: PageProps<"/[lang]/apps">) {
  const { lang, dict } = await loadPage(params);
  const a = dict.apps;
  // Two columns on tablets: with an odd number of apps the last card takes the full row.
  const lastAlone = site.apps.length % 2 === 1;

  return (
    <>
      <PageHeader title={a.title} subtitle={a.subtitle} photo={photos.apps} />
      <section className="relative isolate overflow-hidden bg-paper">
        <InkMountains className="absolute inset-x-0 bottom-0 -z-10 h-[55%] w-full" />
        <div className="mx-auto grid max-w-6xl gap-6 px-6 py-20 sm:py-28 md:grid-cols-2 lg:grid-cols-3">
          {site.apps.map((app, i) => {
            const text = app.text[lang];
            const photo = appPhoto(app.id);
            const links = (
              [
                ["ios", a.ios],
                ["android", a.android],
                ["web", a.web],
              ] as const
            ).filter(([key]) => app.links[key]);

            return (
              <article
                key={app.id}
                className={`reveal group relative isolate flex min-h-[24rem] flex-col justify-end overflow-hidden rounded-3xl p-7 text-ivory shadow-[0_30px_60px_-30px_rgb(8_7_6/0.7)] sm:p-9 ${lastAlone && i === site.apps.length - 1 ? "md:col-span-2 lg:col-span-1" : ""}`}
                style={{ backgroundColor: photo.ink }}
              >
                <span aria-hidden className="card-photo absolute inset-0 -z-20 transition duration-700 group-hover:scale-105" style={photoStyle(photo)} />
                <span aria-hidden className="card-shade-bottom absolute inset-0 -z-10" style={inkStyle(photo)} />
                <span
                  aria-hidden
                  className={`absolute top-7 left-7 grid size-16 place-items-center rounded-2xl text-3xl font-bold text-white shadow-lg ring-1 ring-white/25 sm:top-9 sm:left-9 ${app.color}`}
                >
                  {app.icon}
                </span>
                <h2 className="text-3xl font-semibold [text-shadow:0_1px_14px_rgb(0_0_0/0.5)] sm:text-4xl">{app.name}</h2>
                <p className="mt-1.5 text-sm font-semibold tracking-wide text-gold-200">{text.tagline}</p>
                <p className="mt-3 max-w-md leading-relaxed text-ivory/80">{text.desc}</p>
                <div className="mt-7 flex flex-wrap gap-3 border-t border-gold-300/25 pt-6">
                  {links.length > 0 ? (
                    links.map(([key, label]) => (
                      <a key={key} href={app.links[key]} target="_blank" rel="noopener noreferrer" className="btn-gold !px-6 !py-2.5 text-sm">
                        {label}
                      </a>
                    ))
                  ) : (
                    <span className="rounded-full border border-gold-300/50 bg-black/40 px-5 py-2.5 text-sm font-medium text-gold-100">
                      {dict.common.comingSoon}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
