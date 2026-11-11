import type { Metadata } from "next";
import { CONTENT } from "@/content";
import { CvPage } from "../../../_cv/CvPage";
import { pageAlternates } from "../../../RootDocument";

export const metadata: Metadata = { title: CONTENT.en.ui.cv.title, alternates: pageAlternates("en", "/cv/") };

export default function Page() {
  return <CvPage locale="en" />;
}
