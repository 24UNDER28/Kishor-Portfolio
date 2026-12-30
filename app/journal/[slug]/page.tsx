import { Suspense } from "react";
import type { Metadata } from "next";
import DesktopShell from "@/app/DesktopShell";
import { articles, getArticle } from "@/app/content/articles";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  return {
    title: a ? `${a.title} — Journal` : "Article not found",
    description: a?.excerpt,
  };
}

async function Seo({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  return (
    <div className="sr-only">
      {a ? (
        <>
          <h1>{a.title}</h1>
          <p>{a.date}</p>
          {a.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </>
      ) : (
        <h1>Article not found</h1>
      )}
    </div>
  );
}

export default function ArticlePage({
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
