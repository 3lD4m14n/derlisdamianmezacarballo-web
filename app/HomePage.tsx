import { CONTENT } from "@/content";
import type { Locale } from "@/content/types";
import { recursive } from "@/lib/fonts";
import { Desktop } from "./Desktop";
import styles from "./macchiato.module.css";

// Evaluated at build time: "presente" advances on each deploy.
const BUILD_DATE = new Date();
const NOW_MONTH = BUILD_DATE.getFullYear() * 12 + BUILD_DATE.getMonth();

export function HomePage({ locale }: { locale: Locale }) {
  const other = CONTENT[locale === "es" ? "en" : "es"];
  return (
    <div className={`${styles.page} ${recursive.variable}`}>
      <Desktop
        content={CONTENT[locale]}
        alternate={{ locale: other.locale, base: other.base, workspaceIds: other.ui.workspaces.map((ws) => ws.id) }}
        nowMonth={NOW_MONTH}
      />
    </div>
  );
}
