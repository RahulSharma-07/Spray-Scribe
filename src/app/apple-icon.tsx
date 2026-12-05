import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          borderRadius: 40,
          background: "linear-gradient(135deg, #14b8a6 0%, #0d9488 50%, #0f766e 100%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background glow */}
        <div
          style={{
            position: "absolute",
            top: -20,
            left: -20,
            width: 120,
            height: 120,
            borderRadius: "50%",
            background: "rgba(45, 212, 191, 0.25)",
            filter: "blur(30px)",
          }}
        />
        {/* Grid pattern */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
        {/* Main icon */}
        <div
          style={{
            fontSize: 90,
            lineHeight: 1,
            filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.3))",
            zIndex: 1,
          }}
        >
          ✍️
        </div>
        {/* Dots accent */}
        <div
          style={{
            display: "flex",
            gap: 6,
            marginTop: 12,
            zIndex: 1,
          }}
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: i === 1 ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.4)",
              }}
            />
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
