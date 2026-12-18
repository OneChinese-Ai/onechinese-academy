"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeLabels, locales, type Locale } from "@/i18n/config";

export function LanguageSwitcher({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname();
  // Replace the first path segment (the locale) and keep the rest of the path
  const rest = pathname.split("/").filter(Boolean).slice(1).join("/");

  return (
    <nav aria-label={label} className="flex items-center rounded-full border border-white/10 bg-white/5 p-1 text-xs font-medium">
      {locales.map((l) => (
        <Link
          key={l}
          href={`/${l}/${rest ? `${rest}/` : ""}`}
          hrefLang={l}
          aria-current={l === lang ? "true" : undefined}
          onClick={() => {
            document.cookie = `NEXT_LOCALE=${l}; path=/; max-age=31536000; samesite=lax`;
          }}
          className={`rounded-full px-2.5 py-1 whitespace-nowrap transition ${
            l === lang ? "bg-gold-300 text-obsidian-950 shadow-sm" : "text-ivory/60 hover:text-ivory"
          }`}
        >
          {localeLabels[l]}
        </Link>
      ))}
    </nav>
  );
}
