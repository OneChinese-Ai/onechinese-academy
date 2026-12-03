/**
 * Lesson slot helpers. All times are Thailand time (UTC+7), represented as
 * keys like "2026-12-08T13:00" so they mean the same thing on every device.
 */

export type BookingConfig = {
  openFrom: string;
  openTo: string;
  weekdayHours: readonly [number, number];
  weekendHours: readonly [number, number];
  minNoticeHours: number;
};

const pad = (n: number) => String(n).padStart(2, "0");

/** Epoch ms for a "YYYY-MM-DDTHH:MM" key in Thailand time. */
export const slotTime = (key: string) => Date.parse(`${key}:00+07:00`);

/** "YYYY-MM-DD" for a UTC-midnight Date. */
const dateKey = (d: Date) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;

/** All dates in the open window, as "YYYY-MM-DD". */
export function openDates(cfg: BookingConfig): string[] {
  const out: string[] = [];
  const end = Date.parse(`${cfg.openTo}T00:00:00Z`);
  for (let t = Date.parse(`${cfg.openFrom}T00:00:00Z`); t <= end; t += 86_400_000) out.push(dateKey(new Date(t)));
  return out;
}

/** Day of week (0 = Sunday) for "YYYY-MM-DD". */
export const weekday = (date: string) => new Date(`${date}T00:00:00Z`).getUTCDay();

/** Bookable slot keys for one date, excluding past/too-soon and already booked ones. */
export function slotsForDate(date: string, cfg: BookingConfig, booked: Set<string>, now: number): string[] {
  const day = weekday(date);
  const [start, end] = day === 0 || day === 6 ? cfg.weekendHours : cfg.weekdayHours;
  const earliest = now + cfg.minNoticeHours * 3_600_000;
  const out: string[] = [];
  for (let h = start; h < end; h++) {
    const key = `${date}T${pad(h)}:00`;
    if (slotTime(key) >= earliest && !booked.has(key)) out.push(key);
  }
  return out;
}

/** "13:00–14:00" for a slot key. */
export function slotLabel(key: string): string {
  const h = Number(key.slice(11, 13));
  return `${pad(h)}:00–${pad(h + 1)}:00`;
}
