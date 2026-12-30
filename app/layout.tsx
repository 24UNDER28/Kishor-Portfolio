import type { Metadata } from "next";
// Self-hosted variable fonts (latin subsets via unicode-range). Chosen from
// the npm registry so builds never depend on a third-party font CDN —
// the browser downloads only the subsets it actually renders.
import "@fontsource-variable/bricolage-grotesque/wght.css";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "./globals.css";
import { site } from "@/lib/data";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description:
    "Portfolio of Kishor Shahi Thakuri, a frontend & creative developer in Kathmandu building premium, featherweight websites with Next.js, GSAP, Lenis and Framer Motion.",
  keywords: [
    "Kishor Shahi Thakuri",
    "frontend developer Nepal",
    "creative developer Kathmandu",
    "Next.js developer",
    "GSAP",
    "portfolio",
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
      "Premium, featherweight websites. Fast, precise, quietly beautiful — built in Kathmandu for the world.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description:
      "Premium, featherweight websites. Fast, precise, quietly beautiful — built in Kathmandu for the world.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Providers>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
          >
            Skip to content
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
