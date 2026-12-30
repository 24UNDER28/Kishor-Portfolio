import type { ProjectVisualKind } from "@/lib/data";

/**
 * Generative SVG cover art per project — no stock photos, no image
 * downloads. Each visual is drawn from the brand palette only.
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

function Dashboard() {
  const bars = [70, 110, 88, 150, 122, 190, 168, 230];
  return (
    <>
      <rect width="800" height="600" fill="#0d1526" />
      {Array.from({ length: 7 }).map((_, i) => (
        <line key={i} x1="0" x2="800" y1={90 + i * 70} y2={90 + i * 70} stroke="#ffffff" strokeOpacity="0.07" />
      ))}
      <rect x="70" y="60" width="660" height="54" rx="14" fill="#ffffff" fillOpacity="0.06" />
      <circle cx="105" cy="87" r="9" fill="#1f3ae0" />
      <rect x="130" y="79" width="180" height="16" rx="8" fill="#ffffff" fillOpacity="0.35" />
      {bars.map((h, i) => (
        <rect
          key={i}
          x={86 + i * 82}
          y={500 - h}
          width="46"
          height={h}
          rx="8"
          fill={i === bars.length - 1 ? "#1f3ae0" : "#ffffff"}
          fillOpacity={i === bars.length - 1 ? 1 : 0.22 + i * 0.045}
        />
      ))}
      <polyline
        points="70,470 190,420 310,445 430,355 550,380 670,290 730,250"
        fill="none"
        stroke="#8fa0ff"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <rect x="70" y="516" width="660" height="2" fill="#ffffff" fillOpacity="0.14" />
    </>
  );
}

function Commerce() {
  return (
    <>
      <rect width="800" height="600" fill="#e8ebff" />
      <circle cx="560" cy="180" r="150" fill="#1f3ae0" fillOpacity="0.12" />
      <circle cx="150" cy="470" r="110" fill="#1f3ae0" fillOpacity="0.1" />
      {/* Editorial arch “product” */}
      <path d="M230 540 V280 a170 170 0 0 1 340 0 V540 Z" fill="#0d1526" />
      <path d="M275 540 V300 a125 125 0 0 1 250 0 V540 Z" fill="#1f3ae0" />
      <circle cx="400" cy="330" r="46" fill="#ffffff" fillOpacity="0.92" />
      <rect x="590" y="400" width="140" height="74" rx="14" fill="#ffffff" />
      <rect x="610" y="422" width="80" height="13" rx="6.5" fill="#0d1526" fillOpacity="0.75" />
      <rect x="610" y="446" width="52" height="11" rx="5.5" fill="#1f3ae0" />
      <rect x="70" y="96" width="150" height="16" rx="8" fill="#0d1526" fillOpacity="0.7" />
      <rect x="70" y="126" width="96" height="16" rx="8" fill="#0d1526" fillOpacity="0.35" />
    </>
  );
}

function Trek() {
  const rings = [300, 250, 200, 152, 106, 64];
  return (
    <>
      <rect width="800" height="600" fill="#eef0f7" />
      <g fill="none" stroke="#0d1526" transform="rotate(-14 400 300)">
        {rings.map((r, i) => (
          <ellipse key={r} cx="400" cy="300" rx={r} ry={r * 0.62} strokeWidth="1.4" opacity={0.14 + i * 0.07} />
        ))}
      </g>
      <path
        d="M110 500 C220 415 260 445 345 360 C430 275 450 320 530 245 C580 198 610 175 648 140"
        fill="none"
        stroke="#1f3ae0"
        strokeWidth="4"
        strokeDasharray="1 12"
        strokeLinecap="round"
      />
      <circle cx="110" cy="500" r="9" fill="#1f3ae0" />
      <path d="M648 140 l34 52 h-68 Z" fill="#0d1526" />
      <rect x="622" y="96" width="5" height="48" fill="#0d1526" transform="translate(26 -2)" />
      <path d="M653 98 l38 13 -38 13 Z" fill="#1f3ae0" />
      <rect x="72" y="72" width="168" height="42" rx="21" fill="#ffffff" stroke="#dfe3ec" />
      <rect x="92" y="87" width="110" height="12" rx="6" fill="#0d1526" fillOpacity="0.55" />
    </>
  );
}

function App() {
  return (
    <>
      <rect width="800" height="600" fill="#1b2740" />
      <circle cx="640" cy="120" r="170" fill="#1f3ae0" fillOpacity="0.35" />
      <circle cx="140" cy="500" r="130" fill="#ffffff" fillOpacity="0.05" />
      {/* Phone */}
      <rect x="255" y="70" width="290" height="470" rx="44" fill="#0d1526" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="2" />
      <rect x="355" y="92" width="90" height="14" rx="7" fill="#ffffff" fillOpacity="0.25" />
      <rect x="290" y="140" width="150" height="18" rx="9" fill="#ffffff" fillOpacity="0.8" />
      <rect x="290" y="170" width="96" height="13" rx="6.5" fill="#ffffff" fillOpacity="0.4" />
      <polyline
        points="295,420 345,360 395,392 445,300 500,330 540,260"
        fill="none"
        stroke="#8fa0ff"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="540" cy="253" r="10" fill="#1f3ae0" stroke="#ffffff" strokeWidth="3" />
      <rect x="290" y="452" width="220" height="46" rx="23" fill="#1f3ae0" />
      <rect x="330" y="469" width="140" height="12" rx="6" fill="#ffffff" fillOpacity="0.9" />
      <circle cx="620" cy="300" r="54" fill="#ffffff" />
      <path d="M620 268 v32 l24 16" stroke="#0d1526" strokeWidth="6" strokeLinecap="round" fill="none" />
    </>
  );
}
