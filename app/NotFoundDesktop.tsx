"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { CONTENT } from "@/content";
import type { Locale } from "@/content/types";
import { preferredLocale, readSavedLocale } from "@/lib/lang";
import { WorkspaceLinks, Win } from "./Desktop";
import { LangSwitch } from "./LangSwitch";
import styles from "./macchiato.module.css";

const subscribeNever = () => () => {};
const readPath = () => window.location.pathname;

/** /en/... paths are English; elsewhere the saved choice, then the browser, decide. */
function readLocale(): Locale {
  if (window.location.pathname.startsWith(`${CONTENT.en.base}/`)) return "en";
  return readSavedLocale() ?? preferredLocale(navigator.languages ?? [navigator.language]) ?? "es";
}

export function NotFoundDesktop() {
  // 404.html is prerendered once for every missing URL, so the path is only known in the browser.
  const locale = useSyncExternalStore(subscribeNever, readLocale, () => "es" as Locale);
  const content = CONTENT[locale];
  const { ui } = content;
  const path = useSyncExternalStore(subscribeNever, readPath, () => ui.notFound.pathFallback);
  const router = useRouter();

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = `${ui.notFound.title} · ${content.profile.shortName}`;
  }, [locale, ui, content]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const workspace = ui.workspaces[Number(event.key) - 1];
      if (workspace) router.push(`${content.base}/#${workspace.id}`);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router, ui, content]);

  return (
    <div className={styles.desktop}>
      <nav className={styles.bar} aria-label={ui.workspacesLabel}>
        <WorkspaceLinks workspaces={ui.workspaces} base={`${content.base}/`} />
        <p className={styles.barTitle} aria-hidden="true">
          zsh
        </p>
        <div className={styles.barEnd}>
          <LangSwitch
            current={locale}
            label={ui.languageLabel}
            links={{ es: `${CONTENT.es.base}/`, en: `${CONTENT.en.base}/` }}
            className={styles.lang}
          />
        </div>
      </nav>

      <div className={styles.viewport}>
        <main className={styles.workspace}>
          <div className={styles.layoutFloat}>
            <Win title="zsh" primary className={styles.floating}>
              <div className={styles.mail}>
                <p className={styles.shellLine}>
                  <span className={styles.shellPrompt}>~ $</span> cd {path}
                </p>
                <p className={styles.shellError}>{ui.notFound.error}</p>
                <h1 className={styles.mailHeadline}>404</h1>
                <p className={styles.mailBody}>{ui.notFound.body}</p>
                <Link className={styles.mailSend} href={`${content.base}/`}>
                  {ui.notFound.home}
                </Link>
              </div>
            </Win>
          </div>
        </main>
      </div>
    </div>
  );
}
