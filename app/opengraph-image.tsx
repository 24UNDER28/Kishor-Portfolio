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
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 96px",
          background: "#FFFFFF",
          color: "#111113",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -120,
            width: 520,
            height: 520,
            borderRadius: "50%",
            background: "#B82118",
            opacity: 0.92,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 200,
            bottom: -160,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "#3A5B9D",
            display: "flex",
          }}
        />
        <div style={{ fontSize: 26, letterSpacing: 4, color: "#B82118", display: "flex", textTransform: "uppercase" }}>
          {site.role}
        </div>
        <div style={{ marginTop: 28, fontSize: 96, letterSpacing: -3, display: "flex" }}>{site.name}</div>
        <div style={{ marginTop: 24, fontSize: 32, fontWeight: 900, color: "#6A4845", maxWidth: 760, display: "flex" }}>
          {site.tagline}
        </div>
      </div>
    ),
    { ...size },
  );
}
