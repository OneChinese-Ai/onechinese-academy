import type { CSSProperties } from "react";

/**
 * Pictures used behind cards and page headers (public/brand/cards).
 * `ink` is the picture's own darkest tone: shades under text are made from it,
 * so no picture gets a colour cast.
 */
export type Photo = { file: string; ink: string };

export const photos = {
  private: { file: "cards/01-private-lessons", ink: "#1d0503" },
  group: { file: "cards/02-group-classes", ink: "#240614" },
  lingxi: { file: "cards/03-lingxi", ink: "#0a1f17" },
  apps: { file: "cards/04-oneroom", ink: "#070d21" },
  hsk: { file: "cards/05-hsk-3", ink: "#1c0302" },
  hsk2: { file: "cards/06-hsk-2", ink: "#2a1206" },
  business: { file: "cards/07-business-chinese", ink: "#070c1b" },
  travel: { file: "cards/08-travel-chinese", ink: "#3a0509" },
  daily: { file: "cards/09-everyday-chinese", ink: "#2e0414" },
  package: { file: "cards/10-package", ink: "#fbefe1" },
  pavilion: { file: "hero-pavilion", ink: "#0d0506" },
} satisfies Record<string, Photo>;

/** Picture for an app in `site.apps` (apps without their own picture share one) */
const appPhotos: Record<string, Photo> = { lingxi: photos.lingxi, beike: photos.hsk2 };
export const appPhoto = (id: string): Photo => appPhotos[id] ?? photos.apps;

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Inline style for a `.card-photo` layer */
export const photoStyle = (photo: Photo): CSSProperties => ({ backgroundImage: `url(${base}/brand/${photo.file}.webp)` });

/** Inline style that hands the picture's tone to `.card-shade-*` and `.page-header-*` */
export const inkStyle = (photo: Photo): CSSProperties => ({ "--ink": photo.ink }) as CSSProperties;
