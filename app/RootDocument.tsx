import type { Metadata } from "next";
import { CONTENT, SITE_URL } from "@/content";
import type { Locale } from "@/content/types";
import { redirectScript } from "@/lib/lang";
import "./globals.css";

/* Each language is its own root layout so the server-rendered <html lang> is right. */

export function rootMetadata(locale: Locale): Metadata {
  const { profile, ui } = CONTENT[locale];
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${profile.shortName} · ${profile.role}`,
      template: `%s · ${profile.shortName}`,
    },
    description: ui.description,
    openGraph: { locale: locale === "es" ? "es_PY" : "en_US", siteName: profile.shortName },
  };
}

/** Canonical URL and hreflang alternates for a page, `path` without the language prefix. */
export function pageAlternates(locale: Locale, path: string): Metadata["alternates"] {
  return {
    canonical: `${CONTENT[locale].base}${path}`,
    languages: { es: path, en: `${CONTENT.en.base}${path}`, "x-default": path },
  };
}

export function RootDocument({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const other = locale === "es" ? "en" : "es";
  const side = (l: Locale) => ({
    locale: l,
    base: CONTENT[l].base,
    workspaceIds: CONTENT[l].ui.workspaces.map((ws) => ws.id),
  });

  return (
    <html lang={locale}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: redirectScript(side(locale), side(other)) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
