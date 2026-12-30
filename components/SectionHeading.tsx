import type { ReactNode } from "react";

/**
 * One consistent section-title pattern: title left, supporting sentence
 * right on desktop, stacked on mobile. No decorative eyebrows — the
 * heading itself is the signpost.
 */
export default function SectionHeading({
  title,
  intro,
  dark = false,
}: {
  title: string;
  intro?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div data-reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <h2
        className={`type-display-2 max-w-xl ${dark ? "text-white" : "text-ink"}`}
      >
        {title}
      </h2>
      {intro ? (
        <p className={`max-w-md text-[15px] leading-7 ${dark ? "text-white/70" : "text-muted-foreground"}`}>
          {intro}
        </p>
      ) : null}
    </div>
  );
}
