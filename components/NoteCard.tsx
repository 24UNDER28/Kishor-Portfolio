import Image from "next/image";
import Link from "next/link";
import type { Note } from "@/lib/data";

export default function NoteCard({ note }: { note: Note }) {
  return (
    <article className="group card flex h-full flex-col overflow-hidden transition-colors duration-200 hover:border-accent">
      <Link href={`/notes/${note.slug}`} className="flex h-full flex-col">
        <div className="image-zoom relative aspect-[16/10] bg-accent-soft">
          <Image
            src={note.image}
            alt={note.imageAlt}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
            {note.category} · {note.readTime}
          </p>
          <h3 className="text-2xl">{note.title}</h3>
          <p className="text-[0.9375rem] leading-relaxed text-muted">{note.excerpt}</p>
          <span className="link-underline mt-auto pt-4 text-sm font-semibold">Read note</span>
        </div>
      </Link>
    </article>
  );
}
