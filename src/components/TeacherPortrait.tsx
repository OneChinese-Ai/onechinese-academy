import Image from "next/image";
import { site } from "@/content/site";
import { Hanzi } from "./Hanzi";
import { photos, photoStyle } from "./photos";

/** 因材施教: "teach each student according to who they are" */
export const teachingMotto = ["因", "材", "施", "教"] as const;

/**
 * The teacher's portrait in a gold moon-gate arch with a cinnabar seal.
 * Until a photo is set in `site.teacher.photo`, the arch shows the private-lesson room instead.
 * `motto` adds 因材施教 written top to bottom beside the arch.
 */
export function TeacherPortrait({ alt, motto = false, className = "" }: { alt: string; motto?: boolean; className?: string }) {
  const { photo } = site.teacher;
  return (
    <div className={`flex items-center justify-center gap-5 sm:gap-8 ${className}`}>
      {motto && (
        <div aria-hidden className="flex flex-col items-center gap-2.5">
          <span className="h-12 w-px bg-gradient-to-b from-transparent to-gold-400/70 sm:h-16" />
          {teachingMotto.map((c) => (
            <Hanzi key={c} char={c} className="h-7 w-auto fill-gold-300 sm:h-9" />
          ))}
          <span className="h-12 w-px bg-gradient-to-t from-transparent to-gold-400/70 sm:h-16" />
        </div>
      )}
      <div className="relative w-56 shrink-0 sm:w-72">
        <div className="rounded-t-[7rem] rounded-b-3xl bg-gradient-to-b from-gold-200 via-gold-500 to-gold-600 p-[2px] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.95),0_0_90px_-24px_rgb(211_174_104/0.45)] sm:rounded-t-[9rem]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[calc(7rem-2px)] rounded-b-[calc(1.5rem-2px)] bg-obsidian-950 sm:rounded-t-[calc(9rem-2px)]">
            {photo ? (
              <Image
                src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${photo}`}
                alt={alt}
                fill
                sizes="(min-width: 640px) 18rem, 14rem"
                className="object-cover"
              />
            ) : (
              <div aria-hidden className="card-photo absolute inset-0" style={photoStyle(photos.private)} />
            )}
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
          </div>
        </div>
        {/* seal */}
        <div
          aria-hidden
          className="absolute -right-4 -bottom-4 grid size-16 -rotate-6 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 shadow-[0_14px_30px_-10px_rgb(0_0_0/0.9)] ring-1 ring-ivory/30 ring-inset sm:size-20"
        >
          <Hanzi char="华" className="h-10 w-auto fill-ivory sm:h-12" />
        </div>
      </div>
    </div>
  );
}
