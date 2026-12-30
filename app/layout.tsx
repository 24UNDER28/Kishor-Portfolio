import type { Metadata } from "next";
// Self-hosted fonts via Fontsource (npm): zero CDN requests, latin subsets
// downloaded only as rendered (unicode-range).
import "@fontsource-variable/bricolage-grotesque/wght.css";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";
import { site } from "@/lib/data";
import Providers from "@/components/Providers";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description:
    "Portfolio of Kishor Shahi Thakuri, a creative developer in Kathmandu crafting cinematic, featherweight websites with Next.js, GSAP ScrollTrigger, Lenis and Framer Motion springs.",
  keywords: [
    "Kishor Shahi Thakuri",
    "creative developer Nepal",
    "frontend developer Kathmandu",
    "GSAP ScrollTrigger",
    "horizontal scroll portfolio",
    "Next.js developer",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description:
      "Cinematic, featherweight websites. Directed scroll, spring physics, zero stock photos — built in Kathmandu for the world.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description:
      "Cinematic, featherweight websites. Directed scroll, spring physics, zero stock photos — built in Kathmandu for the world.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-night text-paper">
        {/* Without JS: no preloader trap, gallery becomes a vertical stack */}
        <noscript>
          <style>{`
            [data-preloader] { display: none !important; }
            .work-track { flex-direction: column !important; width: auto !important; }
            .work-panel { width: 100% !important; }
          `}</style>
        </noscript>
        <Providers>
          <Preloader />
          <Cursor />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[96] focus:rounded-full focus:bg-amber focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-night"
          >
            Skip to content
          </a>
          <Header />
          <main id="main-content" className="grain flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
