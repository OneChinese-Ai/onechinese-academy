import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "./config";
import { getDictionary } from "./get-dictionary";

/** Validate the [lang] param and load its dictionary. */
export async function loadPage(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  return { lang: lang as Locale, dict };
}
