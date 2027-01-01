import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import NoteCard from "@/components/NoteCard";
import { notes } from "@/lib/data";

export const metadata: Metadata = {
  title: "Notes",
  description: "Short, practical notes on growth marketing measurement, channel strategy and audits.",
  alternates: { canonical: "/notes" },
};

export default function NotesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container-site">
          <Reveal className="max-w-3xl">
            <p className="eyebrow mb-4">Notes</p>
            <h1 className="display-1">Practical notes on growth</h1>
            <p className="lead mt-6">Short articles on measurement, channel choice and audits. Publish dates are placeholders.</p>
          </Reveal>
        </div>
      </section>
      <section aria-label="All notes" className="section pt-12 md:pt-16">
        <div className="container-site">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {notes.map((note) => (
              <NoteCard key={note.slug} note={note} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
