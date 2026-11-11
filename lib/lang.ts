import type { Locale } from "@/content/types";

/* Kept apart from content/ so client components can import it without bundling every translation. */

export const LOCALES: Locale[] = ["es", "en"];

/** localStorage key for a language the visitor picked by hand with the switch. */
export const LANG_KEY = "lang";

/**
 * First supported language in the browser's preference list, or null when it lists neither.
 * Self-contained on purpose: its source is inlined into the redirect script below.
 */
export function preferredLocale(languages: readonly string[]): Locale | null {
  for (const tag of languages) {
    const lang = String(tag).toLowerCase().split("-")[0];
    if (lang === "es" || lang === "en") return lang;
  }
  return null;
}

export function readSavedLocale(): Locale | null {
  try {
    const saved = window.localStorage.getItem(LANG_KEY);
    return saved === "es" || saved === "en" ? saved : null;
  } catch {
    return null;
  }
}

export function saveLocale(locale: Locale) {
  try {
    window.localStorage.setItem(LANG_KEY, locale);
  } catch {
    // Storage blocked: the switch still navigates, the choice just is not remembered.
  }
}

type Side = { locale: Locale; base: string; workspaceIds: string[] };

/**
 * Inline <head> script that runs before the first paint and moves the visitor to the other
 * language when that is what they want:
 * - A language picked with the switch (localStorage) always wins, on both sides.
 * - Otherwise, only on the Spanish (default) pages, the browser's language decides. Crawlers
 *   and navigation inside the site are left alone so each URL stays indexable and the switch
 *   works even when storage is blocked.
 */
export function redirectScript(from: Side, to: Side): string {
  const hashes = Object.fromEntries(from.workspaceIds.map((id, index) => [id, to.workspaceIds[index]]));
  const detect = from.locale === "es";
  return `(function(){try{
var saved=null;try{saved=localStorage.getItem(${JSON.stringify(LANG_KEY)})}catch(e){}
var want=saved;
if(!want&&${detect}&&!/bot|crawl|spider|slurp|lighthouse|headless/i.test(navigator.userAgent)&&document.referrer.indexOf(location.origin+"/")!==0){
want=(${preferredLocale.toString()})(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||""]);
}
if(want!==${JSON.stringify(to.locale)})return;
var path=location.pathname.slice(${from.base.length})||"/";
var hash=location.hash.slice(1),map=${JSON.stringify(hashes)};
location.replace(${JSON.stringify(to.base)}+path+(hash?"#"+(map[hash]||hash):""));
}catch(e){}})();`;
}
