import Link from "next/link";
import { nav, site, socials } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-site grid gap-10 py-12 sm:grid-cols-2 md:py-16 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-5">
          <p className="font-heading text-2xl font-medium">{site.name}</p>
          <p className="mt-2 text-sm text-muted">{site.role}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{site.description}</p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 lg:col-span-4">
          <div>
            <p className="eyebrow mb-4">Pages</p>
            <ul className="flex flex-col gap-3 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-foreground transition-colors duration-200 hover:text-accent">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-4">Legal</p>
            <ul className="flex flex-col gap-3 text-sm">
              <li>
                <Link href="/privacy" className="text-foreground transition-colors duration-200 hover:text-accent">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-foreground transition-colors duration-200 hover:text-accent">
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        <div className="lg:col-span-3">
          <p className="eyebrow mb-4">Contact</p>
          <ul className="flex flex-col gap-3 text-sm">
            <li className="text-muted [overflow-wrap:anywhere]">{site.email}</li>
            <li className="text-muted">Kathmandu, Nepal</li>
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  className="text-foreground transition-colors duration-200 hover:text-accent"
                >
                  {social.label}
                  <span className="sr-only"> (placeholder link)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-site flex flex-col gap-2 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <p>© {site.name}. All rights reserved.</p>
          <p>Placeholder content: replace before publishing.</p>
        </div>
      </div>
    </footer>
  );
}
