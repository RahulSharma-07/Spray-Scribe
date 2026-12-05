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
          borderRadius: 7,
          background: "linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Glow top-left */}
        <div
          style={{
            position: "absolute",
            top: -4,
            left: -4,
            width: 18,
            height: 18,
            borderRadius: "50%",
            background: "rgba(45,212,191,0.5)",
            filter: "blur(6px)",
          }}
        />
        {/* Pen nib — white triangle pointing bottom-left */}
        <div
          style={{
            position: "absolute",
            top: 4,
            left: 6,
            width: 0,
            height: 0,
            borderStyle: "solid",
            borderWidth: "0 18px 18px 0",
            borderColor: "transparent white transparent transparent",
            opacity: 0.95,
          }}
        />
        {/* Pen body rectangle rotated */}
        <div
          style={{
            position: "absolute",
            bottom: 5,
            right: 5,
            width: 14,
            height: 7,
            background: "white",
            borderRadius: 1,
            transform: "rotate(-45deg)",
            opacity: 0.9,
          }}
        />
        {/* Sparkle dot */}
        <div
          style={{
            position: "absolute",
            top: 4,
            right: 4,
            width: 4,
            height: 4,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.9)",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
