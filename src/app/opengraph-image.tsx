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
          position: "relative",
          background: "#124b68",
          color: "#fff",
        }}
      >
        <svg
          width="1200"
          height="630"
          viewBox="0 0 1200 630"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <pattern id="dither" width="12" height="12" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="rgba(255,255,255,0.12)" />
            </pattern>
          </defs>
          <rect width="1200" height="630" fill="url(#dither)" />
        </svg>
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: 88,
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
            <svg
              width="120"
              height="96"
              viewBox="0 0 40 32"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M11 7.5 4.5 16l6.5 8.5" />
              <path d="M14 9v14" strokeLinecap="butt" />
              <path d="M18 9v14" strokeLinecap="butt" />
              <path d="M22 9v14" strokeLinecap="butt" />
              <path d="M26 9v14" strokeLinecap="butt" />
              <path d="M29 7.5 35.5 16 29 24.5" />
            </svg>
            <div style={{ fontSize: 76, fontWeight: 650, letterSpacing: 0 }}>
              CodelessShipMore
            </div>
          </div>
          <div style={{ marginTop: 42, fontSize: 34, lineHeight: 1.35, opacity: 0.9, maxWidth: 820 }}>
            Paste. Transform. Ship more.
          </div>
          <div style={{ marginTop: 18, fontSize: 24, lineHeight: 1.4, opacity: 0.72, maxWidth: 820 }}>
            Browser-native developer utilities for JSON, SQL, Protobuf, TOTP, and prompt work.
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
