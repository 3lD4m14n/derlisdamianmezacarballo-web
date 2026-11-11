import type { Metadata } from "next";
import { CONTENT } from "@/content";
import { CvPage } from "../../_cv/CvPage";
import { pageAlternates } from "../../RootDocument";

export const metadata: Metadata = { title: CONTENT.es.ui.cv.title, alternates: pageAlternates("es", "/cv/") };

export default function Page() {
  return <CvPage locale="es" />;
}
