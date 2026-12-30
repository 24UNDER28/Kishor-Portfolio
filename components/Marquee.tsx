import { Asterisk } from "lucide-react";
import { marqueeItems } from "@/lib/data";

/** CSS-only marquee (transform on a duplicated track). Pauses on hover,
 *  frozen for reduced-motion visitors by the global CSS rule. */
export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-line bg-surface py-4" aria-label="Capabilities">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {marqueeItems.map((item) => (
              <li
                key={item}
                className="flex items-center whitespace-nowrap font-display text-lg font-semibold tracking-tight text-ink"
              >
                <span className="px-6">{item}</span>
                <Asterisk size={18} className="text-cobalt" aria-hidden />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
