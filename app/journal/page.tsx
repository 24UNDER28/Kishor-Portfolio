import type { Metadata } from "next";
import DesktopShell from "@/app/DesktopShell";
import { articles } from "@/app/content/articles";

export const metadata: Metadata = {
  title: "Journal — Kishor Shahi Thakuri",
  description: "Notes on process, print, web and practice.",
};

export default function JournalPage() {
  return (
    <>
      <DesktopShell />
      <div className="sr-only">
        <h1>Journal</h1>
        <ul>
          {articles.map((a) => (
            <li key={a.slug}>
              <a href={`/journal/${a.slug}`}>{a.title}</a> — {a.date}. {a.excerpt}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
