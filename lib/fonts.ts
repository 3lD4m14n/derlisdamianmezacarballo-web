import { Hanken_Grotesk, IBM_Plex_Mono, Recursive } from "next/font/google";

// next/font self-hosts these at build time: no request to Google from the visitor's browser.

// Home
export const recursive = Recursive({ subsets: ["latin"], axes: ["MONO", "CASL", "CRSV", "slnt"], variable: "--font-recursive" });

// CV
export const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });
export const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex-mono" });
