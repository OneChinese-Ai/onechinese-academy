import { site } from "./site";

export type ContactKind = "email" | "line" | "facebook";

/** Contact channels that have a value in site.ts (empty ones are hidden). */
export function contactChannels() {
  const { email, lineId, lineUrl, facebookUrl } = site.contact;
  const channels: { kind: ContactKind; value: string; href: string; external: boolean }[] = [];
  if (email) channels.push({ kind: "email", value: email, href: `mailto:${email}`, external: false });
  if (lineUrl) channels.push({ kind: "line", value: lineId || "LINE", href: lineUrl, external: true });
  if (facebookUrl) channels.push({ kind: "facebook", value: "OneChinese", href: facebookUrl, external: true });
  return channels;
}
