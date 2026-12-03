import type { Dictionary } from "@/i18n/dictionaries/th";

export type NavKey = "home" | "courses" | "pricing" | "about";

export const navItems: { key: NavKey; path: string }[] = [
  { key: "home", path: "" },
  { key: "courses", path: "/courses" },
  { key: "pricing", path: "/pricing" },
  { key: "about", path: "/about" },
];

export function navLabels(dict: Dictionary): Record<NavKey, string> {
  return { home: dict.nav.home, courses: dict.nav.courses, pricing: dict.nav.pricing, about: dict.nav.about };
}
