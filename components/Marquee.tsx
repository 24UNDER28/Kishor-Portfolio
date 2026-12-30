import { Sparkle } from "lucide-react";
import { marqueeItems } from "@/lib/data";

/**
 * GSAP-driven marquee (loop owned by Providers): constant drift whose
 * speed reacts to scroll velocity. Two identical copies = seamless loop.
 */
export default function Marquee() {
  return (
    <div className="relative overflow-hidden py-6" aria-label="Capabilities">
      <div className="-ml-[5%] w-[110%] -rotate-[1.2deg] border-y border-white/10 bg-night-2/80 py-5">
        <div data-marquee-track className="flex w-max will-change-transform">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
              {marqueeItems.map((item, i) => (
                <li key={item} className="flex items-center whitespace-nowrap">
                  <span
                    className={`px-6 font-display text-4xl font-extrabold uppercase leading-none tracking-tight sm:text-6xl ${
                      i % 2 ? "text-outline" : "text-paper"
                    }`}
                  >
                    {item}
                  </span>
                  <Sparkle size={26} className="shrink-0 text-amber" aria-hidden />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
