import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/constants";

export const runtime = "edge";
export const alt = "KaSar Tech — Intelligent Software for an AI-First World";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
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
          background: "linear-gradient(135deg, #0C1220 0%, #0D2A28 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            marginBottom: 32,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 80,
              height: 80,
              borderRadius: 20,
              background: "linear-gradient(135deg, #0D9488 0%, #2563EB 100%)",
            }}
          >
            <span style={{ color: "white", fontSize: 36, fontWeight: 900 }}>KT</span>
          </div>
          <span style={{ color: "white", fontSize: 56, fontWeight: 800 }}>{SITE_NAME}</span>
        </div>
        <span style={{ color: "#94A3B8", fontSize: 30, textAlign: "center", maxWidth: 900 }}>
          Intelligent Software for an AI-First World
        </span>
      </div>
    ),
    { ...size }
  );
}
