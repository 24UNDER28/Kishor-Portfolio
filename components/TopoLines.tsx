/**
 * Generative topographic contour artwork — the site's signature motif
 * (Kathmandu / the Himalaya). Pure SVG strokes: zero image weight.
 */
export default function TopoLines({ className = "" }: { className?: string }) {
  const rings = [
    { rx: 330, ry: 215, o: 0.16 },
    { rx: 285, ry: 184, o: 0.22 },
    { rx: 240, ry: 153, o: 0.3 },
    { rx: 195, ry: 123, o: 0.38 },
    { rx: 150, ry: 94, o: 0.48 },
    { rx: 105, ry: 66, o: 0.6 },
    { rx: 62, ry: 40, o: 0.75 },
  ];
  return (
    <svg
      className={className}
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="currentColor" transform="rotate(-12 400 300)">
        {rings.map((r) => (
          <ellipse
            key={r.rx}
            cx="400"
            cy="300"
            rx={r.rx}
            ry={r.ry}
            strokeWidth="1.25"
            opacity={r.o}
          />
        ))}
      </g>
      {/* Route to the summit */}
      <path
        d="M96 520 C210 430 250 470 330 390 C410 310 430 360 500 285 C545 237 575 210 608 168"
        fill="none"
        stroke="#4d6bff"
        strokeWidth="2.5"
        strokeDasharray="1 9"
        strokeLinecap="round"
      />
      <circle cx="96" cy="520" r="6" fill="#4d6bff" />
      <circle cx="608" cy="168" r="7" fill="#4d6bff" />
      <circle cx="608" cy="168" r="16" fill="none" stroke="#4d6bff" strokeWidth="1.5" opacity="0.55" />
    </svg>
  );
}
