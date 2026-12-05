import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Spray Scribe — AI Content Generation Platform";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #0a0c09 0%, #0d1a15 50%, #060705 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Glow */}
        <div
          style={{
            position: "absolute",
            top: -100,
            left: "50%",
            transform: "translateX(-50%)",
            width: 800,
            height: 400,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(13,148,136,0.25) 0%, transparent 70%)",
          }}
        />

        {/* Logo area */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "linear-gradient(135deg, #0d9488 0%, #0f766e 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
            }}
          >
            ✍️
          </div>
          <span style={{ fontSize: 42, fontWeight: 900, color: "#2dd4bf" }}>
            Spray Scribe
          </span>
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: 56,
            fontWeight: 900,
            color: "#ffffff",
            textAlign: "center",
            lineHeight: 1.1,
            maxWidth: 900,
            marginBottom: 24,
          }}
        >
          AI Content Generation
          <br />
          <span style={{ color: "#2dd4bf" }}>Free to Start</span>
        </div>

        {/* Sub */}
        <div style={{ fontSize: 24, color: "#9ca3af", textAlign: "center", maxWidth: 700 }}>
          Blogs · Captions · YouTube · Product Copy · Code · Chat
        </div>

        {/* Badge */}
        <div
          style={{
            marginTop: 36,
            padding: "12px 28px",
            borderRadius: 50,
            border: "2px solid rgba(13,148,136,0.4)",
            background: "rgba(13,148,136,0.1)",
            color: "#2dd4bf",
            fontSize: 18,
            fontWeight: 700,
          }}
        >
          10 Free Credits on Signup — No Card Needed
        </div>
      </div>
    ),
    { ...size }
  );
}
