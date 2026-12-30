import { Suspense } from "react";
import type { Metadata } from "next";
import DesktopShell from "@/app/DesktopShell";
import { getProject, projects } from "@/app/content/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return {
    title: p ? `${p.title} — ${p.client}` : "Project not found",
    description: p?.summary,
  };
}

async function Seo({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  return (
    <div className="sr-only">
      {p ? (
        <>
          <h1>{p.title}</h1>
          <p>
            {p.client} · {p.year} · {p.role}
          </p>
          <p>{p.summary}</p>
          <ul>
            {p.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </>
      ) : (
        <h1>Project not found</h1>
      )}
    </div>
  );
}

export default function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <DesktopShell />
      <Suspense fallback={null}>
        <Seo params={params} />
      </Suspense>
    </>
  );
}
