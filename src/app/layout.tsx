import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import "./globals.css";

/* Archivo is variable in width: the display type uses its expanded cut. */
const sans = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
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
  themeColor: "#0F3D2E",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
