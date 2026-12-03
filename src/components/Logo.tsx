import Image from "next/image";
import { Cinzel } from "next/font/google";

const cinzel = Cinzel({ subsets: ["latin"], weight: ["600", "700"] });
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image src={`${base}/brand/emblem.png`} alt="" width={40} height={40} className="size-10" priority />
      <span className={`${cinzel.className} flex flex-col leading-none text-ink`}>
        <span className="text-lg font-bold tracking-[0.18em]">ONE</span>
        <span className="mt-0.5 text-[0.6rem] font-semibold tracking-[0.42em]">CHINESE</span>
      </span>
    </span>
  );
}
