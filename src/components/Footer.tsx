import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/th";
import { site } from "@/content/site";
import { contactChannels } from "@/content/contact";
import { Logo } from "./Logo";
import { navItems, navLabels } from "./nav";

export function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const labels = navLabels(dict);
  return (
    <footer className="relative bg-obsidian-950 text-ivory">
      <div className="rule-gold" />
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/50">{dict.footer.tagline}</p>
        </div>
        <ul className="grid grid-cols-2 content-start gap-2 text-sm">
          {navItems.map(({ key, path }) => (
            <li key={key}>
              <Link href={`/${lang}${path}`} className="text-ivory/60 transition hover:text-gold-300">
                {labels[key]}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="space-y-2 text-sm text-ivory/60">
          {contactChannels().map((c) => (
            <li key={c.kind}>
              <a
                href={c.href}
                className="transition hover:text-gold-300"
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {dict.about[c.kind]}: {c.value}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-white/5 py-6 text-center text-xs tracking-wide text-ivory/35">
        © {new Date().getFullYear()} {site.name}. {dict.footer.rights}
      </div>
    </footer>
  );
}
