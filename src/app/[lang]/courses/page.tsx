import type { Metadata } from "next";
import { site } from "@/content/site";
import { loadPage } from "@/i18n/page-utils";
import { PageHeader } from "@/components/PageHeader";

export async function generateMetadata({ params }: PageProps<"/[lang]/courses">): Promise<Metadata> {
  const { lang, dict } = await loadPage(params);
  return { title: dict.courses.title, description: dict.courses.subtitle, alternates: { canonical: `/${lang}/courses` } };
}

const levelStyles = {
  beginner: "bg-emerald-50 text-emerald-700",
  intermediate: "bg-amber-50 text-amber-700",
  advanced: "bg-brand-50 text-brand-700",
} as const;

export default async function CoursesPage({ params }: PageProps<"/[lang]/courses">) {
  const { lang, dict } = await loadPage(params);
  const { courses } = dict;
  const nf = new Intl.NumberFormat(lang);

  return (
    <>
      <PageHeader title={courses.title} subtitle={courses.subtitle} />
      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-24 sm:grid-cols-2 lg:grid-cols-3">
        {courses.items.map((course, i) => {
          const stats = site.courseStats[i];
          return (
            <article
              key={course.code}
              className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-brand-600">{course.code}</span>
                {stats && (
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${levelStyles[stats.level]}`}>
                    {courses.levels[stats.level]}
                  </span>
                )}
              </div>
              <h2 className="mt-4 text-xl font-semibold">{course.name}</h2>
              <p className="mt-2 flex-1 text-stone-600">{course.desc}</p>
              {stats && (
                <dl className="mt-6 flex gap-6 border-t border-stone-100 pt-4 text-sm text-stone-500">
                  <div>
                    <dt className="sr-only">{courses.lessons}</dt>
                    <dd>
                      <span className="font-semibold text-ink">{nf.format(stats.lessons)}</span> {courses.lessons}
                    </dd>
                  </div>
                  <div>
                    <dt className="sr-only">{courses.words}</dt>
                    <dd>
                      <span className="font-semibold text-ink">{nf.format(stats.words)}</span> {courses.words}
                    </dd>
                  </div>
                </dl>
              )}
            </article>
          );
        })}
      </section>
    </>
  );
}
