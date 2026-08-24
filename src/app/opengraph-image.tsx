import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 72,
            height: 72,
            borderRadius: 36,
            background: "#1d1d1f",
            color: "white",
            fontSize: 30,
            fontWeight: 700,
          }}
        >
          {profile.initials}
        </div>
        <div
          style={{
            marginTop: 40,
            fontSize: 58,
            fontWeight: 700,
            color: "#1d1d1f",
            maxWidth: 900,
            lineHeight: 1.15,
          }}
        >
          {profile.name}
        </div>
        <div
          style={{
            marginTop: 16,
            fontSize: 30,
            color: "#6e6e73",
            maxWidth: 900,
          }}
        >
          {profile.title}
        </div>
        <div
          style={{
            marginTop: 48,
            width: 96,
            height: 6,
            borderRadius: 3,
            background: "#0071e3",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
