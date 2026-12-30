"use client";

export default function DesktopIcon({
  glyph,
  label,
  onOpen,
}: {
  glyph: string;
  label: string;
  onOpen: () => void;
}) {
  return (
    <button className="os-icon" onClick={onOpen} title={label}>
      <span className="os-icon-glyph" aria-hidden>
        {glyph}
      </span>
      <span className="os-icon-label">{label}</span>
    </button>
  );
}
