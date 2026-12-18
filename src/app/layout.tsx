import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

/* Familjen Grotesk for headings, Plex Sans for reading, Plex Mono for readouts. */
const display = Familjen_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  // Public address of the deployed site, used for social-preview image links.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://arnabmaitycs.github.io"),
  title: "Arnab Maity · Computer Vision & Biometrics",
  description:
    "Arnab Maity is a research engineer working on latent fingerprint identification, synthetic-media verification and production ML systems.",
  openGraph: {
    title: "Arnab Maity",
    description: "Research engineer · computer vision, biometrics and media forensics.",
    images: ["/arnab.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0A1428",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
