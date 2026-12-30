import { ImageResponse } from "next/og";
import { site } from "@/lib/data";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#ffffff",
          overflow: "hidden",
        }}
      >
        {[760, 600, 440, 280].map((d) => (
          <div
            key={d}
            style={{
              position: "absolute",
              right: -d / 3,
              top: -d / 3,
              width: d,
              height: d,
              borderRadius: "50%",
              border: "2px solid rgba(13,21,38,0.16)",
              display: "flex",
            }}
          />
        ))}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "72px 88px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div
              style={{
                width: 84,
                height: 84,
                borderRadius: 22,
                background: "#0b1120",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 48,
                fontWeight: 700,
              }}
            >
              K
            </div>
            <div style={{ fontSize: 26, color: "#556175", display: "flex" }}>{site.coordinates}</div>
          </div>
          <div style={{ marginTop: 44, fontSize: 76, fontWeight: 700, letterSpacing: -2, color: "#0d1526", display: "flex" }}>
            {site.name}
          </div>
          <div style={{ marginTop: 16, fontSize: 34, color: "#1f3ae0", fontWeight: 600, display: "flex" }}>
            {site.role}
          </div>
          <div style={{ marginTop: 28, fontSize: 24, color: "#556175", display: "flex" }}>
            Premium. Featherweight. Unmistakably crafted.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
