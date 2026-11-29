import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Costa Rica Breeze";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ fontSize: 64, background: "#1a1a2e", color: "white", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
        Costa Rica Breeze
      </div>
    ),
    { ...size }
  );
}
