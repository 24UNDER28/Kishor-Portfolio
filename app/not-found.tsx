import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="section flex min-h-[70vh] items-center pt-16">
      <div className="container-site max-w-2xl">
        <p className="eyebrow mb-4">404</p>
        <h1 className="display-1">This page has moved or never existed.</h1>
        <p className="lead mt-6">
          Try the home page, browse the selected work, or read the latest notes.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn btn-primary">
            Back to home
          </Link>
          <Link href="/work" className="btn btn-secondary">
            View work
          </Link>
          <Link href="/notes" className="btn btn-secondary">
            Read notes
          </Link>
        </div>
      </div>
    </section>
  );
}
