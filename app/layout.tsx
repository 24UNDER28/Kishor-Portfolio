import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/lib/data";
import Providers from "@/components/Providers";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-night text-paper">
        {/* Without JS: no preloader trap */}
        <noscript>
          <style>{`[data-preloader] { display: none !important; }`}</style>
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
          <main id="main-content" className="flex-1">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
