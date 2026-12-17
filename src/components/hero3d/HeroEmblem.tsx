import { glyphs } from "./glyphs";

/**
 * Static version of the 3D artwork (gold 华, cinnabar moon, rings). Shown while the WebGL
 * scene loads, and kept for visitors without WebGL or who prefer reduced motion.
 */
export function HeroEmblem({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-340 -340 680 680" aria-hidden className={className}>
      <defs>
        <radialGradient id="emblem-moon" cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#d6262a" />
          <stop offset="0.6" stopColor="#8c1220" />
          <stop offset="1" stopColor="#4a0810" />
        </radialGradient>
        <linearGradient id="emblem-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3cf" />
          <stop offset="0.35" stopColor="#e4c88a" />
          <stop offset="0.7" stopColor="#b98f45" />
          <stop offset="1" stopColor="#f0ddb0" />
        </linearGradient>
        <filter id="emblem-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="6" dy="10" stdDeviation="8" floodColor="#000" floodOpacity="0.55" />
        </filter>
      </defs>
      <circle r="205" fill="url(#emblem-moon)" />
      <g fill="none" stroke="url(#emblem-gold)">
        <circle r="218" strokeWidth="5" />
        <ellipse rx="262" ry="96" strokeWidth="2" transform="rotate(-24)" />
        <ellipse rx="292" ry="150" strokeWidth="3" transform="rotate(38)" />
        <ellipse rx="322" ry="60" strokeWidth="1.2" transform="rotate(72)" />
      </g>
      <path
        d={glyphs["华"].d}
        fill="url(#emblem-gold)"
        filter="url(#emblem-shadow)"
        transform="scale(0.31) translate(-504 380)"
      />
    </svg>
  );
}
