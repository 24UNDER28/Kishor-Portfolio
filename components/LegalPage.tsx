import Reveal from "@/components/Reveal";

interface LegalSection {
  heading: string;
  body: string[];
}

export default function LegalPage({
  eyebrow,
  title,
  updated,
  sections,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <section className="section pt-16 md:pt-24">
      <div className="container-site max-w-3xl">
        <Reveal>
          <p className="eyebrow mb-4">{eyebrow}</p>
          <h1 className="display-2">{title}</h1>
          <p className="mt-4 text-sm text-muted">{updated}</p>
        </Reveal>
        <div className="mt-12 flex flex-col gap-10 border-t border-border pt-12">
          {sections.map((section) => (
            <Reveal key={section.heading}>
              <h2 className="text-2xl">{section.heading}</h2>
              <div className="mt-4 flex flex-col gap-4 text-[1.0625rem] leading-relaxed text-foreground">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
