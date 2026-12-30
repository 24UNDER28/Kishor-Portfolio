import "@fontsource/inter-tight/400.css";
import "@fontsource/inter-tight/700.css";
import "@fontsource/permanent-marker/400.css";

/*
 * Hero section — recreated from the MEGUS reference (2541x1347).
 * Every position/size is expressed in cqw (1% of the hero width), so the
 * layout scales exactly like the reference frame at any viewport width.
 * 1cqw = 25.41px at the reference resolution.
 */
const AVATAR_COLORS = ["#7a3a1c", "#c9803a", "#2e5f7a", "#6b8f7a", "#a8512a"];

export default function Hero() {
  return (
    <section
      aria-label="MEGUS hero"
      className="relative w-full overflow-hidden bg-[#2c100c] text-white [container-type:inline-size]"
      style={{ aspectRatio: "2541 / 1347", fontFamily: "'Inter Tight', sans-serif" }}
    >
      {/* Background: clay-court photo (text removed from plate) */}
      <img
        src="/hero-bg.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Faint frame rules */}
      <div className="pointer-events-none absolute inset-y-0 left-[1.1cqw] w-px bg-white/10" style={{ left: "1.1cqw" }} />
      <div className="pointer-events-none absolute inset-y-0 w-px bg-white/10" style={{ left: "98.4cqw" }} />

      {/* Top navigation */}
      <div className="absolute" style={{ left: "20.8cqw", top: "1.2cqw", fontSize: "1.2cqw", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1 }}>
        MEGUS<span style={{ fontSize: "0.55cqw", verticalAlign: "top", marginLeft: "0.2cqw" }}>®</span>
      </div>
      <div className="absolute whitespace-nowrap" style={{ left: "24.7cqw", top: "1.45cqw", fontSize: "0.85cqw", fontWeight: 400, lineHeight: 1 }}>
        Toronto (CA) <span style={{ opacity: 0.6 }}>[01:58:48]</span>
      </div>
      <nav className="absolute whitespace-nowrap uppercase" style={{ top: "1.5cqw", fontSize: "0.85cqw", fontWeight: 700, lineHeight: 1 }}>
        <span className="absolute" style={{ left: "63.3cqw" }}>
          Case Studies <span style={{ opacity: 0.6 }}>[06]</span>
        </span>
        <span className="absolute opacity-50" style={{ left: "67.6cqw" }}>/</span>
        <span className="absolute" style={{ left: "69.5cqw" }}>Services</span>
        <span className="absolute opacity-50" style={{ left: "72.3cqw" }}>/</span>
        <span className="absolute" style={{ left: "73.3cqw" }}>Blog</span>
        <span className="absolute opacity-50" style={{ left: "75.8cqw" }}>/</span>
        <span className="absolute" style={{ left: "76.6cqw" }}>Contact</span>
      </nav>

      {/* Meta row */}
      <div className="absolute whitespace-nowrap" style={{ left: "21.2cqw", top: "6.9cqw", fontSize: "0.8cqw", fontWeight: 400, lineHeight: 1, opacity: 0.85 }}>
        (©2018 - ©2026)
      </div>
      <div className="absolute whitespace-nowrap uppercase" style={{ left: "72.9cqw", top: "6.9cqw", fontSize: "0.8cqw", fontWeight: 400, lineHeight: 1 }}>
        Based in TORENTO (CA)
      </div>

      {/* Giant wordmark */}
      <h1
        className="absolute whitespace-nowrap font-bold leading-none"
        style={{
          left: "20.6cqw",
          top: "8.2cqw",
          fontSize: "16.6cqw",
          letterSpacing: "-0.03em",
          lineHeight: 1,
        }}
      >
        MEGUS
      </h1>
      <span
        className="absolute font-bold"
        style={{ left: "77.7cqw", top: "9.3cqw", fontSize: "1.9cqw", lineHeight: 1 }}
        aria-hidden="true"
      >
        ®
      </span>

      {/* Discipline list */}
      <div
        className="absolute flex items-center whitespace-nowrap uppercase"
        style={{ left: "21.2cqw", top: "25.1cqw", gap: "1.25cqw", fontSize: "0.92cqw", fontWeight: 700, lineHeight: 1 }}
      >
        <span>Design</span>
        <span className="opacity-40">/</span>
        <span>Development</span>
        <span className="opacity-40">/</span>
        <span>Marketing</span>
        <span className="opacity-40">/</span>
        <span>Branding</span>
      </div>

      {/* Script accent */}
      <div
        className="absolute whitespace-nowrap"
        style={{
          left: "68.2cqw",
          top: "23.6cqw",
          fontFamily: "'Permanent Marker', cursive",
          fontSize: "4.3cqw",
          lineHeight: 1,
          color: "#ff3f00",
          transform: "skewX(-12deg)",
          transformOrigin: "left bottom",
        }}
      >
        STUDIO
      </div>

      {/* Award block */}
      <div className="absolute" style={{ left: "21.1cqw", top: "29.4cqw", fontSize: "0.72cqw", lineHeight: 1.2 }}>
        <div style={{ opacity: 0.7, fontWeight: 400 }}>Design Award</div>
        <div style={{ fontWeight: 700 }}>Best Nominies</div>
        <div style={{ fontWeight: 700 }}>Awwwards 2026</div>
      </div>

      {/* Reviews */}
      <div className="absolute flex items-center" style={{ left: "21.2cqw", top: "32.4cqw" }}>
        {AVATAR_COLORS.map((c, i) => (
          <span
            key={c}
            className="block rounded-full border border-white/80"
            style={{
              width: "1.42cqw",
              height: "1.42cqw",
              background: c,
              marginLeft: i === 0 ? 0 : "-0.5cqw",
            }}
          />
        ))}
        <div className="ml-[0.9cqw]" style={{ lineHeight: 1.1 }}>
          <div style={{ fontSize: "1.1cqw", fontWeight: 700 }}>4.9/5</div>
          <div className="uppercase" style={{ fontSize: "0.66cqw", fontWeight: 400, opacity: 0.85 }}>
            Based on 230 reviews
          </div>
        </div>
      </div>

      {/* Intro paragraph */}
      <p
        className="absolute uppercase"
        style={{ left: "67.4cqw", top: "30.6cqw", width: "11.2cqw", fontSize: "0.7cqw", lineHeight: "0.82cqw", fontWeight: 400 }}
      >
        <span style={{ fontWeight: 700 }}>We turn bold ideas into focused digital experiences</span>, where strategy meets craft
        and <span style={{ fontWeight: 700 }}>every interaction is built with</span>{" "}
        <span style={{ fontWeight: 700 }}>purpose, clarity,</span> and measurable <span style={{ fontWeight: 700 }}>impact.</span>
      </p>

      {/* Live dot accent */}
      <span
        className="absolute rounded-full"
        style={{ left: "29.2cqw", top: "8.6cqw", width: "0.8cqw", height: "0.8cqw", background: "#9fc3c9" }}
      />
    </section>
  );
}
