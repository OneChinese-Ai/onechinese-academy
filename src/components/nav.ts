import type { Dictionary } from "@/i18n/dictionaries/th";

export type NavKey = "home" | "private" | "group" | "apps" | "about";

export const navItems: { key: NavKey; path: string }[] = [
  { key: "home", path: "" },
  { key: "private", path: "/private-lessons" },
  { key: "group", path: "/group-classes" },
  { key: "apps", path: "/apps" },
  { key: "about", path: "/about" },
];

export function navLabels(dict: Dictionary): Record<NavKey, string> {
  const { home, private: priv, group, apps, about } = dict.nav;
  return { home, private: priv, group, apps, about };
}

/** Link to the booking section */
export const bookingHref = (lang: string) => `/${lang}/private-lessons#book`;
