import type { ReactNode } from "react";

/** Section heading with a brush stroke under it: cinnabar on cream sections, gold on dark ones. */
export function SectionTitle({
  children,
  subtitle,
  align = "center",
  tone = "light",
}: {
  children: ReactNode;
  subtitle?: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
}) {
  const centred = align === "center";
  return (
    <header className={`reveal ${centred ? "mx-auto max-w-2xl text-center" : ""}`}>
      <h2 className="text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">{children}</h2>
      <svg viewBox="0 0 240 14" aria-hidden className={`mt-3 h-3 w-40 ${tone === "dark" ? "fill-gold-400" : "fill-brand-600"} ${centred ? "mx-auto" : ""}`}>
        <path d="M3 9.5C38 3.5 92 1.8 138 3.2c36 1.1 70 3.4 99 7.3-31-1.6-64-2.4-99-2.2C92 8.6 42 10 6 12.6 2.4 12.9 0.8 10 3 9.5Z" />
      </svg>
      {subtitle && <p className={`mt-5 leading-relaxed ${tone === "dark" ? "text-ivory/65" : "text-stone-600"}`}>{subtitle}</p>}
    </header>
  );
}
