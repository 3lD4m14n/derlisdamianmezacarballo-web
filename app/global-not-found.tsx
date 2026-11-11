import type { Metadata } from "next";
import { CONTENT } from "@/content";
import { recursive } from "@/lib/fonts";
import { NotFoundDesktop } from "./NotFoundDesktop";
import styles from "./macchiato.module.css";
import "./globals.css";

/*
 * One 404.html serves every missing URL in both languages, so it renders in Spanish and
 * NotFoundDesktop switches to English in the browser when the path or the visitor asks for it.
 */
export const metadata: Metadata = {
  title: `${CONTENT.es.ui.notFound.title} · ${CONTENT.es.profile.shortName}`,
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="es">
      <body>
        <div className={`${styles.page} ${recursive.variable}`}>
          <NotFoundDesktop />
        </div>
      </body>
    </html>
  );
}
