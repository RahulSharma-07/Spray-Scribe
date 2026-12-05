import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          background: "linear-gradient(135deg, #0d9488 0%, #0f766e 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Glow effect */}
        <div
          style={{
            position: "absolute",
            top: -4,
            left: -4,
            width: 20,
            height: 20,
            borderRadius: "50%",
            background: "rgba(45, 212, 191, 0.4)",
            filter: "blur(6px)",
          }}
        />
        {/* Pen nib shape */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
            lineHeight: 1,
          }}
        >
          ✍
        </div>
      </div>
    ),
    { ...size }
  );
}
