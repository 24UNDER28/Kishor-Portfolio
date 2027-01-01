import Reveal from "@/components/Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  intro?: string;
  action?: React.ReactNode;
  id?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  action,
  id,
}: SectionHeadingProps) {
  return (
    <Reveal className="mb-10 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between 3xl:mb-20">
      <div className="max-w-2xl">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h2 id={id} className="display-2">
          {title}
        </h2>
        {intro ? <p className="lead mt-5">{intro}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </Reveal>
  );
}
