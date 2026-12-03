import type { MetadataRoute } from "next";
import { htmlLang, locales } from "@/i18n/config";
import { navItems } from "@/components/nav";
import { site } from "@/content/site";

export const dynamic = "force-static";

// Every page in every language, with links to its translations.
export default function sitemap(): MetadataRoute.Sitemap {
  return navItems.flatMap(({ path }) =>
    locales.map((lang) => ({
      url: `${site.url}/${lang}${path}/`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [htmlLang[l], `${site.url}/${l}${path}/`])),
      },
    })),
  );
}
