export const locales = ["th", "en", "zh"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "th";

export const localeLabels: Record<Locale, string> = {
  th: "ไทย",
  en: "English",
  zh: "中文",
};

/** Value used for the <html lang> attribute. */
export const htmlLang: Record<Locale, string> = {
  th: "th",
  en: "en",
  zh: "zh-CN",
};

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
