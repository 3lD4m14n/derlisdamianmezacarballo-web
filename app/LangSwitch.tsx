"use client";

import type { Locale } from "@/content/types";
import { LOCALES, saveLocale } from "@/lib/lang";

/*
 * Plain <a> on purpose: each language has its own root layout (<html lang>), and Next.js
 * reloads the page when crossing root layouts anyway.
 */
export function LangSwitch({
  current,
  label,
  links,
  className,
}: {
  current: Locale;
  label: string;
  links: Record<Locale, string>;
  className?: string;
}) {
  return (
    <ul className={className} aria-label={label}>
      {LOCALES.map((locale) => (
        <li key={locale}>
          <a
            href={links[locale]}
            hrefLang={locale}
            lang={locale}
            aria-current={locale === current ? "true" : undefined}
            onClick={() => saveLocale(locale)}
          >
            {locale}
          </a>
        </li>
      ))}
    </ul>
  );
}
