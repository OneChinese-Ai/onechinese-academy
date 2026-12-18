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
    <header className="sticky top-0 z-40 border-b border-gold-500/15 bg-obsidian-950 text-ivory">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-6">
        <Link href={`/${lang}`} aria-label="OneChinese">
          <Logo />
        </Link>

        <NavLinks
          lang={lang}
          labels={labels}
          className="hidden items-center gap-6 text-sm font-medium tracking-wide lg:flex xl:gap-9"
          linkClassName="whitespace-nowrap transition"
        />

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <LanguageSwitcher lang={lang} label={dict.nav.language} />
          <Link
            href={bookingHref(lang)}
            className="btn-gold !px-5 !py-2 text-sm whitespace-nowrap"
          >
            {dict.nav.cta}
          </Link>
        </div>

        {/* Phone and tablet menu: <details> works without JavaScript */}
        <details className="group relative lg:hidden">
          <summary
            aria-label={dict.nav.menu}
            className="grid size-10 cursor-pointer list-none place-items-center rounded-lg text-gold-200 hover:bg-white/10 [&::-webkit-details-marker]:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path className="group-open:hidden" d="M4 7h16M4 12h16M4 17h16" />
              <path className="hidden group-open:block" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </summary>
          <div className="absolute right-0 mt-3 w-64 rounded-2xl border border-gold-500/25 bg-obsidian-900 p-4 shadow-2xl shadow-black/60">
            <NavLinks
              lang={lang}
              labels={labels}
              className="flex flex-col gap-1 text-base font-medium"
              linkClassName="block rounded-lg px-3 py-2 hover:bg-white/5"
            />
            <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4">
              <LanguageSwitcher lang={lang} label={dict.nav.language} />
              <Link
                href={bookingHref(lang)}
                className="btn-gold !py-2.5 text-sm"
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
