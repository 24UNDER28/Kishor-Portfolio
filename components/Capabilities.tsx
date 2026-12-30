import { capabilities } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Capabilities() {
  return (
    <section id="capabilities" className="scroll-mt-24 border-t border-line bg-surface py-20 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          title="Capabilities"
          intro="The stack is a means, not the message. Everything below is chosen per project — and every runtime dependency has to justify its bytes."
        />

        <div data-reveal-group className="mt-12 border-t border-line">
          {capabilities.map((row) => (
            <div
              key={row.group}
              className="grid gap-4 border-b border-line py-8 transition-colors duration-300 hover:bg-paper/70 sm:px-4 lg:grid-cols-[15rem_1fr] lg:items-center"
            >
              <h3 className="font-display text-lg font-bold tracking-tight text-ink">{row.group}</h3>
              <ul className="flex flex-wrap gap-2">
                {row.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line bg-paper px-4 py-2 text-sm font-medium text-ink-2"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          data-reveal
          className="mt-10 flex flex-col gap-3 rounded-[1.5rem] border border-cobalt/15 bg-cobalt-tint/50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <p className="font-display text-lg font-bold tracking-tight text-ink">
            Toolchain, honestly divided
          </p>
          <p className="max-w-xl text-sm leading-6 text-muted-foreground">
            Runtime: Next.js, GSAP, Lenis, Framer Motion. Build-time only: Omniroute, Graphify,
            21st Dev, Agent Skills and Ponytail — they never add a byte to your visitors&rsquo;
            download. Full breakdown in the README.
          </p>
        </div>
      </div>
    </section>
  );
}
