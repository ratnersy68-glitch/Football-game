import { ImageResponse } from "next/og";
import { markPaths } from "@/components/brand/logo-paths";
import { site } from "@/config/site";

export const alt = `${site.name}. ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const { background, accent, text, muted } = site.colors;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background, color: text, padding: 80 }}>
        <svg width="233" height="200" viewBox={markPaths.viewBox}>
          <path d={markPaths.stroke} fill={text} />
          <path d={markPaths.corner} fill={accent} />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, letterSpacing: -3 }}>{site.tagline}</div>
          <div style={{ fontSize: 36, color: muted, marginTop: 20 }}>{site.name}</div>
        </div>
      </div>
    ),
    size,
  );
}
