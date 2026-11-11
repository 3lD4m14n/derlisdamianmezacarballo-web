import { RootDocument, rootMetadata } from "../RootDocument";

export const metadata = rootMetadata("es");

export default function SpanishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="es">{children}</RootDocument>;
}
