import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/th";
import { site } from "@/content/site";
import { Logo } from "./Logo";
import { CurrentYear } from "./CurrentYear";
import { navItems, navLabels } from "./nav";

export function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const labels = navLabels(dict);
  return (
    <footer className="border-t border-stone-200 bg-stone-50">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-3 text-sm text-stone-500">{dict.footer.tagline}</p>
        </div>
        <ul className="grid grid-cols-2 gap-2 text-sm">
          {navItems.map(({ key, path }) => (
            <li key={key}>
              <Link href={`/${lang}${path}`} className="text-stone-600 hover:text-brand-600">
                {labels[key]}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="space-y-2 text-sm text-stone-600">
          <li>
            <a href={`mailto:${site.contact.email}`} className="hover:text-brand-600">
              {site.contact.email}
            </a>
          </li>
          <li>
            <a href={site.contact.lineUrl} className="hover:text-brand-600" target="_blank" rel="noopener noreferrer">
              LINE {site.contact.lineId}
            </a>
          </li>
          <li>
            <a href={site.contact.facebookUrl} className="hover:text-brand-600" target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
          </li>
        </ul>
      </div>
      <div className="border-t border-stone-200 py-5 text-center text-xs text-stone-400">
        © <CurrentYear /> {site.name}. {dict.footer.rights}
      </div>
    </footer>
  );
}
