import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="container-site max-w-2xl">
        <p className="eyebrow mb-4">404</p>
        <h1 className="display-1">This page has moved or never existed.</h1>
        <p className="lead mt-6">
          Try the home page, browse the selected work, or read the latest notes.
        </p>
        <div className="mt-10 flex flex-col gap-3 xs:flex-row">
          <Link href="/" className="btn btn-primary w-full xs:w-auto">
            Back to home
          </Link>
          <Link href="/work" className="btn btn-secondary w-full xs:w-auto">
            View work
          </Link>
          <Link href="/notes" className="btn btn-secondary w-full xs:w-auto">
            Read notes
          </Link>
        </div>
      </div>
    </section>
  );
}
