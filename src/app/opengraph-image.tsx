import { ImageResponse } from "next/og"

export const alt = "CodelessShipMore"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
          background: "linear-gradient(135deg, #C65D3A 0%, #D97757 55%, #E9A17B 100%)",
          color: "#fff",
          fontSize: 72,
          fontWeight: 700,
        }}
      >
        <div>CodelessShipMore</div>
        <div style={{ fontSize: 28, fontWeight: 400, opacity: 0.9 }}>
          Developer utilities for JSON, SQL, Protobuf &amp; more
        </div>
      </div>
    ),
    { ...size }
  )
}
