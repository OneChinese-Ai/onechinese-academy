import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/th";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { bookingHref, navLabels } from "./nav";

export function Header({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const labels = navLabels(dict);
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/70 bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <Link href={`/${lang}`} aria-label="OneChinese">
          <Logo />
        </Link>

        <NavLinks
          lang={lang}
          labels={labels}
          className="hidden items-center gap-6 text-sm lg:gap-8 font-medium md:flex"
          linkClassName="transition"
        />

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher lang={lang} label={dict.nav.language} />
          <Link
            href={bookingHref(lang)}
            className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
          >
            {dict.nav.cta}
          </Link>
        </div>

        {/* Mobile menu: <details> works without JavaScript */}
        <details className="group relative md:hidden">
          <summary
            aria-label={dict.nav.menu}
            className="grid size-10 cursor-pointer list-none place-items-center rounded-lg hover:bg-stone-100 [&::-webkit-details-marker]:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2">
              <path className="group-open:hidden" d="M4 7h16M4 12h16M4 17h16" />
              <path className="hidden group-open:block" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </summary>
          <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-stone-200 bg-white p-4 shadow-xl">
            <NavLinks
              lang={lang}
              labels={labels}
              className="flex flex-col gap-1 text-base font-medium"
              linkClassName="block rounded-lg px-3 py-2 hover:bg-stone-50"
            />
            <div className="mt-4 flex flex-col gap-3 border-t border-stone-100 pt-4">
              <LanguageSwitcher lang={lang} label={dict.nav.language} />
              <Link
                href={bookingHref(lang)}
                className="rounded-full bg-brand-600 px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                {dict.nav.cta}
              </Link>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
