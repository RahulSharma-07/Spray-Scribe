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
          borderRadius: 38,
          background: "linear-gradient(135deg, #14b8a6 0%, #0d9488 60%, #0f766e 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Glow */}
        <div
          style={{
            position: "absolute",
            top: -20,
            left: -20,
            width: 120,
            height: 120,
            borderRadius: "50%",
            background: "rgba(45,212,191,0.3)",
            filter: "blur(30px)",
          }}
        />

        {/* Pen body — large diagonal white shape */}
        <div
          style={{
            position: "absolute",
            top: 28,
            left: 34,
            width: 112,
            height: 112,
            display: "flex",
          }}
        >
          {/* Pen using CSS triangle + rectangle */}
          <div
            style={{
              width: 0,
              height: 0,
              borderStyle: "solid",
              borderWidth: "0 60px 60px 0",
              borderColor: "transparent rgba(255,255,255,0.95) transparent transparent",
              position: "absolute",
              top: 0,
              left: 0,
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              right: 0,
              width: 65,
              height: 30,
              background: "rgba(255,255,255,0.9)",
              borderRadius: 2,
              transform: "rotate(-45deg)",
            }}
          />
        </div>

        {/* Sparkle circle top-right */}
        <div
          style={{
            position: "absolute",
            top: 34,
            right: 28,
            width: 14,
            height: 14,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.95)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 28,
            right: 22,
            width: 26,
            height: 26,
            borderRadius: "50%",
            border: "2px solid rgba(255,255,255,0.4)",
          }}
        />

        {/* Three dots at bottom */}
        <div
          style={{
            position: "absolute",
            bottom: 18,
            display: "flex",
            gap: 8,
          }}
        >
          {["rgba(255,255,255,0.9)", "rgba(255,255,255,0.5)", "rgba(255,255,255,0.3)"].map((color, i) => (
            <div
              key={i}
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: color,
              }}
            />
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
