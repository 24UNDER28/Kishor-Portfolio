import type { Metadata } from "next";
import DesktopShell from "@/app/DesktopShell";
import { projects } from "@/app/content/projects";

export const metadata: Metadata = {
  title: "Work — Kishor Shahi Thakuri",
  description: "Selected identity, web, packaging and product work.",
};

export default function WorkPage() {
  return (
    <>
      <DesktopShell />
      <div className="sr-only">
        <h1>Work</h1>
        <ul>
          {projects.map((p) => (
            <li key={p.slug}>
              <a href={`/work/${p.slug}`}>{p.title}</a> — {p.client}, {p.year}.{" "}
              {p.summary}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
