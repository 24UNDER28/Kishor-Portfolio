"use client";

export default function NotFoundWindow({
  onOpenRoute,
}: {
  onOpenRoute: (r: string) => void;
}) {
  const path =
    typeof window !== "undefined" ? window.location.pathname : "/unknown";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div className="pixel" style={{ fontSize: 14 }}>
        ERROR 404
      </div>
      <div
        style={{
          border: "2px solid var(--os-fg)",
          padding: 12,
          transform: "rotate(-1.5deg)",
          background: "var(--os-bg)",
        }}
      >
        <div className="pixel" style={{ fontSize: 10 }}>
          FILE NOT FOUND
        </div>
        <p style={{ margin: "6px 0 0 0", wordBreak: "break-all" }}>
          {path}
        </p>
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button className="os-btn" onClick={() => onOpenRoute("/work")}>
          VIEW WORK
        </button>
        <button className="os-btn" onClick={() => onOpenRoute("/")}>
          SHOW DESKTOP
        </button>
      </div>
    </div>
  );
}
