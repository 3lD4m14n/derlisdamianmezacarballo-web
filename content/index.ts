import { en } from "./en";
import { es } from "./es";
import type { Content, Locale } from "./types";

export type * from "./types";

export const CONTENT: Record<Locale, Content> = { es, en };

export const SITE_URL = "https://derlisdamianmezacarballo-web.vercel.app";

/** localStorage key for a language the visitor picked by hand. */
export const LANG_KEY = "lang";

/** Months between two ISO months, from a fixed epoch. */
export function monthIndex(iso: string): number {
  const [year, month] = iso.split("-").map(Number);
  return year * 12 + (month - 1);
}

/** "3a 6m" / "3y 6m" style duration between two month indexes. */
export function formatDuration(months: number, { ui }: Content): string {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  if (years === 0) return `${rest}m`;
  return rest === 0 ? `${years}${ui.yearShort}` : `${years}${ui.yearShort} ${rest}m`;
}

/** "may 2021" from "2021-05". */
export function formatMonth(iso: string, { ui }: Content): string {
  const [year, month] = iso.split("-").map(Number);
  return `${ui.months[month - 1]} ${year}`;
}

/** "may 2021 – nov 2024" or "feb 2026 – presente". */
export function formatPeriod(start: string, end: string | null, content: Content): string {
  return `${formatMonth(start, content)} – ${end ? formatMonth(end, content) : content.ui.present}`;
}
