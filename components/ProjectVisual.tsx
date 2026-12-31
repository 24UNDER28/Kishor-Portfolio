import type { ProjectVisualKind } from "@/lib/data";

/**
 * Generative SVG cover art per project — richer layered scenes with
 * gradients and glow. Zero image downloads; inner layers carry
 * [data-h-inner] parallax during the horizontal scroll.
 */
export default function ProjectVisual({ kind }: { kind: ProjectVisualKind }) {
  return (
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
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

function Dashboard() {
  const bars = [70, 112, 88, 152, 124, 196, 170, 238];
  return (
    <>
      <defs>
        <linearGradient id="db-bar" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#2b44d6" />
          <stop offset="100%" stopColor="#8fa2ff" />
        </linearGradient>
        <linearGradient id="db-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4d6bff" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#4d6bff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="db-glow" cx="0.78" cy="0.12" r="0.7">
          <stop offset="0%" stopColor="#4d6bff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#4d6bff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="#0a0f1e" />
      <rect width="800" height="600" fill="url(#db-glow)" />
      {Array.from({ length: 7 }).map((_, i) => (
        <line key={i} x1="0" x2="800" y1={96 + i * 68} y2={96 + i * 68} stroke="#ffffff" strokeOpacity="0.06" />
      ))}
      <rect x="64" y="54" width="672" height="58" rx="16" fill="#ffffff" fillOpacity="0.06" stroke="#ffffff" strokeOpacity="0.1" />
      <circle cx="100" cy="83" r="10" fill="#4d6bff" />
      <rect x="126" y="74" width="190" height="17" rx="8.5" fill="#ffffff" fillOpacity="0.4" />
      <rect x="560" y="74" width="120" height="17" rx="8.5" fill="#ffb224" fillOpacity="0.85" />
      <path d="M70 470 L190 418 L310 444 L430 352 L550 378 L670 288 L736 248 L736 505 L70 505 Z" fill="url(#db-area)" />
      <polyline points="70,470 190,418 310,444 430,352 550,378 670,288 736,248" fill="none" stroke="#8fa2ff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {bars.map((h, i) => (
        <rect key={i} x={88 + i * 82} y={508 - h} width="44" height={h} rx="9" fill={i === bars.length - 1 ? "url(#db-bar)" : "#ffffff"} fillOpacity={i === bars.length - 1 ? 1 : 0.16 + i * 0.05} />
      ))}
      <circle cx="736" cy="248" r="12" fill="#ffb224" stroke="#0a0f1e" strokeWidth="4" />
    </>
  );
}

function Commerce() {
  return (
    <>
      <defs>
        <linearGradient id="cm-arch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffb224" />
          <stop offset="100%" stopColor="#2b44d6" />
        </linearGradient>
        <radialGradient id="cm-glow" cx="0.3" cy="0.2" r="0.85">
          <stop offset="0%" stopColor="#4d6bff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#4d6bff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="#0d1322" />
      <rect width="800" height="600" fill="url(#cm-glow)" />
      {Array.from({ length: 9 }).map((_, r) =>
        Array.from({ length: 13 }).map((_, c) => (
          <circle key={`${r}-${c}`} cx={60 + c * 58} cy={52 + r * 58} r="2" fill="#ffffff" fillOpacity="0.14" />
        )),
      )}
      <path d="M228 545 V282 a172 172 0 0 1 344 0 V545 Z" fill="url(#cm-arch)" />
      <path d="M278 545 V306 a122 122 0 0 1 244 0 V545 Z" fill="#0d1322" fillOpacity="0.35" />
      <circle cx="400" cy="332" r="48" fill="#eef1f8" />
      <circle cx="400" cy="332" r="48" fill="none" stroke="#ffb224" strokeWidth="3" strokeDasharray="6 8" />
      <rect x="596" y="404" width="148" height="80" rx="16" fill="#eef1f8" />
      <rect x="618" y="428" width="84" height="14" rx="7" fill="#0d1526" fillOpacity="0.8" />
      <rect x="618" y="454" width="54" height="12" rx="6" fill="#2b44d6" />
      <rect x="64" y="92" width="170" height="18" rx="9" fill="#eef1f8" fillOpacity="0.85" />
      <rect x="64" y="126" width="104" height="18" rx="9" fill="#eef1f8" fillOpacity="0.35" />
      <rect x="64" y="545" width="672" height="2" fill="#ffffff" fillOpacity="0.15" />
    </>
  );
}

function Trek() {
  const rings = [320, 268, 216, 166, 118, 72];
  return (
    <>
      <defs>
        <radialGradient id="tr-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#ffb224" />
          <stop offset="100%" stopColor="#ffb224" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="#0a1118" />
      <circle cx="640" cy="130" r="120" fill="url(#tr-sun)" opacity="0.8" />
      <g fill="none" stroke="#9db4ff" transform="rotate(-14 400 310)">
        {rings.map((r, i) => (
          <ellipse key={r} cx="400" cy="310" rx={r} ry={r * 0.6} strokeWidth="1.5" opacity={0.14 + i * 0.08} />
        ))}
      </g>
      <path d="M104 506 C216 420 258 452 344 364 C428 278 448 324 528 248 C578 200 608 176 646 140" fill="none" stroke="#ffb224" strokeWidth="4.5" strokeDasharray="1 13" strokeLinecap="round" />
      <circle cx="104" cy="506" r="10" fill="#4d6bff" stroke="#0a1118" strokeWidth="3" />
      <path d="M646 140 l40 60 h-80 Z" fill="#eef1f8" />
      <path d="M646 140 l40 60 h-40 Z" fill="#4d6bff" />
      <rect x="652" y="84" width="6" height="58" fill="#eef1f8" transform="translate(28 0)" />
      <path d="M686 86 l44 15 -44 15 Z" fill="#ffb224" />
      <rect x="68" y="70" width="196" height="46" rx="23" fill="#eef1f8" fillOpacity="0.1" stroke="#ffffff" strokeOpacity="0.25" />
      <rect x="92" y="87" width="130" height="13" rx="6.5" fill="#ffffff" fillOpacity="0.75" />
    </>
  );
}

function App() {
  return (
    <>
      <defs>
        <linearGradient id="ap-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4d6bff" />
          <stop offset="100%" stopColor="#ffb224" />
        </linearGradient>
        <radialGradient id="ap-glow" cx="0.8" cy="0.1" r="0.8">
          <stop offset="0%" stopColor="#2b44d6" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#2b44d6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="#0a0e1a" />
      <rect width="800" height="600" fill="url(#ap-glow)" />
      <circle cx="150" cy="510" r="140" fill="#ffffff" fillOpacity="0.04" />
      <rect x="252" y="64" width="296" height="478" rx="46" fill="#0d1526" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="2" />
      <rect x="358" y="88" width="84" height="13" rx="6.5" fill="#ffffff" fillOpacity="0.25" />
      <rect x="288" y="136" width="156" height="19" rx="9.5" fill="#ffffff" fillOpacity="0.85" />
      <rect x="288" y="168" width="100" height="13" rx="6.5" fill="#ffffff" fillOpacity="0.4" />
      <path d="M295 424 L345 362 L395 394 L445 302 L498 332 L540 262 L540 470 L295 470 Z" fill="#4d6bff" fillOpacity="0.14" />
      <polyline points="295,424 345,362 395,394 445,302 498,332 540,262" fill="none" stroke="url(#ap-line)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="540" cy="255" r="11" fill="#ffb224" stroke="#0a0e1a" strokeWidth="3" />
      <rect x="288" y="316" width="104" height="58" rx="14" fill="#ffffff" fillOpacity="0.08" stroke="#ffffff" strokeOpacity="0.14" />
      <rect x="408" y="316" width="104" height="58" rx="14" fill="#ffffff" fillOpacity="0.08" stroke="#ffffff" strokeOpacity="0.14" />
      <rect x="288" y="452" width="224" height="48" rx="24" fill="#2b44d6" />
      <rect x="332" y="470" width="136" height="12" rx="6" fill="#ffffff" fillOpacity="0.92" />
      <circle cx="626" cy="296" r="56" fill="#eef1f8" />
      <path d="M626 262 v34 l25 17" stroke="#0d1526" strokeWidth="7" strokeLinecap="round" fill="none" />
    </>
  );
}
