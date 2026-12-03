"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, type NavKey } from "./nav";

export function NavLinks({
  lang,
  labels,
  className = "",
  linkClassName = "",
}: {
  lang: string;
  labels: Record<NavKey, string>;
  className?: string;
  linkClassName?: string;
}) {
  const pathname = usePathname().replace(/\/$/, "");
  return (
    <ul className={className}>
      {navItems.map(({ key, path }) => {
        const href = `/${lang}${path}`;
        const active = path === "" ? pathname === href : pathname.startsWith(href);
        return (
          <li key={key}>
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={`${linkClassName} ${active ? "text-brand-600" : "text-stone-600 hover:text-ink"}`}
            >
              {labels[key]}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
