import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
// Self-hosted: no third-party font requests at runtime. Headings use the
// uploaded Thunder variable font (see Fonts/); sub-headings use Cal Sans
// and body uses Geist Mono, both self-hosted via Fontsource.
import "@fontsource-variable/cal-sans/full.css";
import "@fontsource-variable/geist-mono/wght.css";
import "./globals.css";
import { site } from "@/lib/data";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

/**
 * Thunder (variable, wght 100–900) — the global heading typeface, exposed
 * as --font-thunder and consumed by the --font-heading token in
 * globals.css. Only the weight axis is declared; the font's secondary
 * CNTR (contrast) axis stays at its default (0 = LC), whose thicker
 * hairlines stay legible at small heading sizes — the HC instances
 * nearly vanish at Black weights.
 */
const thunder = localFont({
  src: "../Fonts/Thunder-VF.ttf",
  variable: "--font-thunder",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
  // Let the design run edge-to-edge on notched phones; gutters in
  // globals.css (.container-site) keep content clear of the notch.
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={thunder.variable}>
      <body className="flex min-h-svh flex-col bg-background text-foreground">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
