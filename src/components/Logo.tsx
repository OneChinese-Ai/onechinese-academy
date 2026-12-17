import { Cinzel } from "next/font/google";

const cinzel = Cinzel({ subsets: ["latin"], weight: ["600", "700"] });
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Gold emblem + wordmark, for dark backgrounds. The emblem image is used as a mask so it takes the gold gradient. */
export function Logo({ className = "" }: { className?: string }) {
  const mask = `url(${base}/brand/emblem.png) center / contain no-repeat`;
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        aria-hidden
        className="size-10 bg-gradient-to-br from-gold-100 via-gold-300 to-gold-500"
        style={{ mask, WebkitMask: mask }}
      />
      <span className={`${cinzel.className} flex flex-col leading-none text-ivory`}>
        <span className="text-lg font-bold tracking-[0.18em]">ONE</span>
        <span className="mt-0.5 text-[0.6rem] font-semibold tracking-[0.42em] text-gold-300">CHINESE</span>
      </span>
    </span>
  );
}
