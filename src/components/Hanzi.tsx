import { glyphs, type GlyphChar } from "./hero3d/glyphs";

/**
 * A Chinese character drawn from its outline, so it looks the same on every device
 * (no Chinese web font to download). Size it with CSS; colour comes from `fill-*` / `stroke-*` classes.
 */
export function Hanzi({ char, className = "", outline = false }: { char: GlyphChar; className?: string; outline?: boolean }) {
  return (
    <svg viewBox="0 -900 1000 1040" aria-hidden className={className}>
      <path
        d={glyphs[char].d}
        {...(outline ? { fill: "none", strokeWidth: 1.25, vectorEffect: "non-scaling-stroke" as const } : {})}
      />
    </svg>
  );
}
