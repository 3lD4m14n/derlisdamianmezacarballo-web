import type { Metadata } from "next";
import { HomePage } from "../../HomePage";
import { pageAlternates } from "../../RootDocument";

export const metadata: Metadata = { alternates: pageAlternates("en", "/") };

export default function Page() {
  return <HomePage locale="en" />;
}
