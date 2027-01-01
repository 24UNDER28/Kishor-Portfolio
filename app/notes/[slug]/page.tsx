import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { notes, site } from "@/lib/data";

export function generateStaticParams() {
  return notes.map((note) => ({ slug: note.slug }));
}

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const note = notes.find((item) => item.slug === slug);
  if (!note) return { title: "Note not found" };
  return {
    title: note.title,
    description: note.excerpt,
    alternates: { canonical: `/notes/${note.slug}` },
    openGraph: { title: note.title, description: note.excerpt, type: "article", authors: [site.name] },
  };
}

export default async function NotePage({ params }: { params: Params }) {
  const { slug } = await params;
  const note = notes.find((item) => item.slug === slug);
  if (!note) notFound();

  return (
    <article>
      <section className="page-hero">
        <div className="container-site max-w-3xl">
          <Reveal>
            <Link href="/notes" className="link-underline text-sm font-semibold">
              ← All notes
            </Link>
            <p className="mt-10 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
              {note.category} · {note.readTime} · {note.date}
            </p>
            <h1 className="display-2 mt-4">{note.title}</h1>
            <p className="lead mt-6">{note.excerpt}</p>
          </Reveal>
          <Reveal
            delay={0.06}
            className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[24px] border border-border bg-accent-soft md:mt-12"
          >
            <Image
              src={note.image}
              alt={note.imageAlt}
              fill
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
              priority
            />
          </Reveal>
        </div>
      </section>
      <div className="section pt-10 md:pt-14">
        <div className="container-site max-w-3xl">
          <div className="flex flex-col gap-6 text-base leading-[1.75] text-foreground sm:text-[1.0625rem] 3xl:text-xl">
            {note.body.map((block, index) => (
              <section key={index} className="flex flex-col gap-5">
                {block.heading ? <h2 className="mt-6 text-3xl">{block.heading}</h2> : null}
                {block.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
                {block.bullets ? (
                  <ul className="flex list-disc flex-col gap-3 pl-6 marker:text-accent">
                    {block.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
          <div className="mt-16 rounded-[20px] border border-border bg-surface p-6 sm:p-8 3xl:p-10">
            <p className="font-heading text-2xl">Want a second pair of eyes on your funnel?</p>
            <Link href="/contact" className="link-underline mt-4 inline-block text-sm font-semibold">
              Book a call →
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
