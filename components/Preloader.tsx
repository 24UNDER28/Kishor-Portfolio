/**
 * Intro curtain — server-rendered so it covers the first paint, animated
 * away by GSAP in Providers (counter → lift → hero entrance).
 * Hidden instantly for reduced-motion (CSS) and without JS (noscript style
 * in the root layout).
 */
export default function Preloader() {
  return (
    <div
      data-preloader
      aria-hidden="true"
      className="fixed inset-0 z-[90] flex flex-col justify-between bg-night px-5 py-8 sm:px-10"
    >
      <div data-pre-inner>
        <div className="flex items-start justify-between">
          <p className="type-data text-muted-foreground">KISHOR SHAHI THAKURI</p>
          <p className="type-data text-muted-foreground">PORTFOLIO ©2026</p>
        </div>
        <p className="type-serif-italic mt-6 text-2xl text-cobalt-bright">loading the experience…</p>
      </div>

      <div data-pre-inner>
        <div className="flex items-end justify-between gap-6">
          <p className="type-data mb-4 hidden text-muted-foreground sm:block">
            KATHMANDU — 27.7172°N 85.3240°E
          </p>
          <p className="font-display text-[22vw] font-extrabold leading-[0.8] tracking-tighter text-paper sm:text-[13rem]">
            <span data-pre-count>000</span>
            <span className="text-cobalt">%</span>
          </p>
        </div>
        <div className="mt-6 h-px w-full bg-white/10">
          <div data-pre-bar className="h-full origin-left scale-x-0 bg-cobalt" />
        </div>
      </div>
    </div>
  );
}
