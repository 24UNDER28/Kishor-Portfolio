import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource/press-start-2p/400.css";
import "@fontsource/vt323/400.css";
import "./globals.css";
import { site } from "@/app/content/site";

export const metadata: Metadata = {
  title: `${site.owner} — ${site.role}`,
  description: site.tagline,
  openGraph: {
    title: `${site.owner} — ${site.role}`,
    description: site.tagline,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="overflow-hidden">{children}</body>
    </html>
  );
}
