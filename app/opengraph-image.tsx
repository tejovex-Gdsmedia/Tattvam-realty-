import { ImageResponse } from "next/og";
import { BRAND_NAME, TAGLINE } from "@/data/site";

export const alt = `${BRAND_NAME} — ${TAGLINE}`;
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
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#1A1A1A",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(201,162,75,0.25), transparent 45%)",
        }}
      >
        <div style={{ width: 90, height: 2, backgroundColor: "#C9A24B", marginBottom: 28 }} />
        <div style={{ fontSize: 72, color: "#F8F6F0", fontWeight: 600, letterSpacing: -1 }}>
          {BRAND_NAME}
        </div>
        <div style={{ marginTop: 18, fontSize: 30, color: "#E8CF86" }}>{TAGLINE}</div>
      </div>
    ),
    { ...size }
  );
}
