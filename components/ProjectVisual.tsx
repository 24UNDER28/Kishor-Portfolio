import type { ProjectVisualKind } from "@/lib/data";

/**
 * Generative SVG cover art per project — light "paper" mockups: white
 * panels, ink hairlines, cobalt data and amber sparks. Zero image
 * downloads; inner layers carry [data-h-inner] parallax during the
 * horizontal scroll.
 */
export default function ProjectVisual({ kind }: { kind: ProjectVisualKind }) {
  return (
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      {kind === "dashboard" && <Dashboard />}
      {kind === "commerce" && <Commerce />}
      {kind === "trek" && <Trek />}
      {kind === "app" && <App />}
    </svg>
  );
}

/* Shared light-theme palette (mirrors the tokens in app/globals.css) */
const INK = "#0b1120";
const PAPER = "#ffffff";
const SURFACE = "#f4f6fb";
const SURFACE_2 = "#e6ebf5";
const LINE = "#d7deec";
const COBALT = "#4d6bff";
const COBALT_DEEP = "#2b44d6";
const COBALT_SOFT = "#dfe5ff";
const AMBER = "#ffb224";

function Dashboard() {
  const bars = [70, 112, 88, 152, 124, 196, 170, 238];
  return (
    <>
      <defs>
        <linearGradient id="db-bar" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={COBALT_DEEP} />
          <stop offset="100%" stopColor={COBALT} />
        </linearGradient>
        <linearGradient id="db-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={COBALT} stopOpacity="0.22" />
          <stop offset="100%" stopColor={COBALT} stopOpacity="0" />
        </linearGradient>
        <radialGradient id="db-glow" cx="0.78" cy="0.12" r="0.7">
          <stop offset="0%" stopColor={COBALT} stopOpacity="0.16" />
          <stop offset="100%" stopColor={COBALT} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill={SURFACE} />
      <rect width="800" height="600" fill="url(#db-glow)" />
      {Array.from({ length: 7 }).map((_, i) => (
        <line key={i} x1="0" x2="800" y1={96 + i * 68} y2={96 + i * 68} stroke={LINE} />
      ))}
      {/* Window bar */}
      <rect x="64" y="54" width="672" height="58" rx="16" fill={PAPER} stroke={LINE} />
      <circle cx="100" cy="83" r="10" fill={COBALT} />
      <rect x="126" y="74" width="190" height="17" rx="8.5" fill={INK} fillOpacity="0.16" />
      <rect x="560" y="74" width="120" height="17" rx="8.5" fill={AMBER} />
      {/* Revenue area + line */}
      <path d="M70 470 L190 418 L310 444 L430 352 L550 378 L670 288 L736 248 L736 505 L70 505 Z" fill="url(#db-area)" />
      <polyline
        points="70,470 190,418 310,444 430,352 550,378 670,288 736,248"
        fill="none"
        stroke={COBALT_DEEP}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Bars */}
      {bars.map((h, i) => (
        <rect
          key={i}
          x={88 + i * 82}
          y={508 - h}
          width="44"
          height={h}
          rx="9"
          fill={i === bars.length - 1 ? "url(#db-bar)" : SURFACE_2}
        />
      ))}
      <circle cx="736" cy="248" r="12" fill={AMBER} stroke={PAPER} strokeWidth="4" />
    </>
  );
}

function Commerce() {
  return (
    <>
      <defs>
        <linearGradient id="cm-arch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={COBALT} />
          <stop offset="100%" stopColor={COBALT_DEEP} />
        </linearGradient>
        <radialGradient id="cm-glow" cx="0.3" cy="0.2" r="0.85">
          <stop offset="0%" stopColor={COBALT} stopOpacity="0.14" />
          <stop offset="100%" stopColor={COBALT} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="#f7f9fd" />
      <rect width="800" height="600" fill="url(#cm-glow)" />
      {Array.from({ length: 9 }).map((_, r) =>
        Array.from({ length: 13 }).map((_, c) => (
          <circle key={`${r}-${c}`} cx={60 + c * 58} cy={52 + r * 58} r="2" fill={INK} fillOpacity="0.1" />
        )),
      )}
      {/* Product arch */}
      <path d="M228 545 V282 a172 172 0 0 1 344 0 V545 Z" fill="url(#cm-arch)" />
      <path d="M278 545 V306 a122 122 0 0 1 244 0 V545 Z" fill={PAPER} fillOpacity="0.16" />
      <circle cx="400" cy="332" r="48" fill={PAPER} />
      <circle cx="400" cy="332" r="48" fill="none" stroke={AMBER} strokeWidth="3" strokeDasharray="6 8" />
      {/* Product tile */}
      <rect x="596" y="404" width="148" height="80" rx="16" fill={PAPER} stroke={LINE} />
      <rect x="618" y="428" width="84" height="14" rx="7" fill={INK} fillOpacity="0.18" />
      <rect x="618" y="454" width="54" height="12" rx="6" fill={COBALT_DEEP} />
      {/* Headline bars */}
      <rect x="64" y="92" width="170" height="18" rx="9" fill={INK} fillOpacity="0.8" />
      <rect x="64" y="126" width="104" height="18" rx="9" fill={INK} fillOpacity="0.22" />
      <rect x="64" y="545" width="672" height="2" fill={INK} fillOpacity="0.1" />
    </>
  );
}

function Trek() {
  const rings = [320, 268, 216, 166, 118, 72];
  return (
    <>
      <defs>
        <radialGradient id="tr-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor={AMBER} stopOpacity="0.55" />
          <stop offset="100%" stopColor={AMBER} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="#f2f6fc" />
      <circle cx="640" cy="130" r="130" fill="url(#tr-sun)" />
      <g fill="none" stroke={COBALT} transform="rotate(-14 400 310)">
        {rings.map((r, i) => (
          <ellipse key={r} cx="400" cy="310" rx={r} ry={r * 0.6} strokeWidth="1.5" opacity={0.16 + i * 0.09} />
        ))}
      </g>
      {/* Route to the summit */}
      <path
        d="M104 506 C216 420 258 452 344 364 C428 278 448 324 528 248 C578 200 608 176 646 140"
        fill="none"
        stroke={COBALT_DEEP}
        strokeWidth="4.5"
        strokeDasharray="1 13"
        strokeLinecap="round"
      />
      <circle cx="104" cy="506" r="10" fill={AMBER} stroke={PAPER} strokeWidth="3" />
      {/* Peak + flag */}
      <path d="M646 140 l40 60 h-80 Z" fill={PAPER} stroke={INK} strokeOpacity="0.28" strokeWidth="2" />
      <path d="M646 140 l40 60 h-40 Z" fill={COBALT_SOFT} />
      <rect x="680" y="84" width="6" height="58" fill={INK} />
      <path d="M686 86 l44 15 -44 15 Z" fill={AMBER} />
      {/* Floating meta pill */}
      <rect x="68" y="70" width="196" height="46" rx="23" fill={PAPER} fillOpacity="0.9" stroke={LINE} />
      <rect x="92" y="87" width="130" height="13" rx="6.5" fill={INK} fillOpacity="0.45" />
    </>
  );
}

function App() {
  return (
    <>
      <defs>
        <linearGradient id="ap-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={COBALT} />
          <stop offset="100%" stopColor={AMBER} />
        </linearGradient>
        <radialGradient id="ap-glow" cx="0.8" cy="0.1" r="0.8">
          <stop offset="0%" stopColor={COBALT} stopOpacity="0.16" />
          <stop offset="100%" stopColor={COBALT} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="#eef2fa" />
      <rect width="800" height="600" fill="url(#ap-glow)" />
      <circle cx="150" cy="510" r="140" fill={COBALT} fillOpacity="0.06" />
      {/* Device */}
      <rect x="252" y="64" width="296" height="478" rx="46" fill={PAPER} stroke={INK} strokeOpacity="0.18" strokeWidth="2" />
      <rect x="358" y="88" width="84" height="13" rx="6.5" fill={INK} fillOpacity="0.15" />
      <rect x="288" y="136" width="156" height="19" rx="9.5" fill={INK} fillOpacity="0.8" />
      <rect x="288" y="168" width="100" height="13" rx="6.5" fill={INK} fillOpacity="0.3" />
      {/* Chart */}
      <path d="M295 424 L345 362 L395 394 L445 302 L498 332 L540 262 L540 470 L295 470 Z" fill={COBALT} fillOpacity="0.12" />
      <polyline
        points="295,424 345,362 395,394 445,302 498,332 540,262"
        fill="none"
        stroke="url(#ap-line)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="540" cy="255" r="11" fill={AMBER} stroke={PAPER} strokeWidth="3" />
      {/* Stat tiles */}
      <rect x="288" y="316" width="104" height="58" rx="14" fill={SURFACE} stroke={LINE} />
      <rect x="408" y="316" width="104" height="58" rx="14" fill={SURFACE} stroke={LINE} />
      {/* CTA */}
      <rect x="288" y="452" width="224" height="48" rx="24" fill={COBALT_DEEP} />
      <rect x="332" y="470" width="136" height="12" rx="6" fill={PAPER} fillOpacity="0.92" />
      {/* Floating clock */}
      <circle cx="626" cy="296" r="56" fill={PAPER} stroke={LINE} strokeWidth="2" />
      <path d="M626 262 v34 l25 17" stroke={INK} strokeWidth="7" strokeLinecap="round" fill="none" />
    </>
  );
}
