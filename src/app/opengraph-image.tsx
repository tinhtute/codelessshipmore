import { readFile } from "node:fs/promises"
import { join } from "node:path"

import { ImageResponse } from "next/og"

import { LOGO_MARK_PATH, LOGO_VIEW_BOX } from "@/lib/logo-mark"

export const alt = "CodelessShipMore"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function OpengraphImage() {
  const literataItalic = await readFile(
    join(process.cwd(), "src/app/fonts/Literata-Italic.ttf")
  )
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
            <svg width="104" height="104" viewBox={LOGO_VIEW_BOX}>
              <defs>
                <linearGradient id="logoGradient" x1="18%" y1="15%" x2="88%" y2="82%">
                  <stop offset="0%" stopColor="#0789B2" />
                  <stop offset="55%" stopColor="#0BA8C8" />
                  <stop offset="100%" stopColor="#18C6E1" />
                </linearGradient>
              </defs>
              <path d={LOGO_MARK_PATH} fill="url(#logoGradient)" />
            </svg>
            <div
              style={{
                fontFamily: "Literata",
                fontStyle: "italic",
                fontSize: 76,
                fontWeight: 600,
                letterSpacing: 0,
              }}
            >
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
    {
      ...size,
      fonts: [
        {
          name: "Literata",
          data: literataItalic,
          style: "italic",
          weight: 600,
        },
      ],
    }
  )
}
