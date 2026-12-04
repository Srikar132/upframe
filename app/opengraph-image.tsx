import { ImageResponse } from "next/og";
import tokens from "@/design/tokens.json";

export const alt = "UPFRAME — websites, apps and software";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const { yellow, lilac, lime, coral, paper, ink } = tokens.color.block;

const border = `5px solid ${ink}`;
const shadow = `10px 10px 0 ${ink}`;

/** Twelve-point star, matching components/shared/starburst.tsx. */
const star = Array.from({ length: 24 }, (_, i) => {
  const radius = i % 2 === 0 ? 47 : 35;
  const angle = (Math.PI * i) / 12;
  return `${i === 0 ? "M" : "L"}${(50 + radius * Math.sin(angle)).toFixed(2)} ${(50 - radius * Math.cos(angle)).toFixed(2)}`;
}).join(" ");

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: yellow,
          color: ink,
          padding: "48px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 14,
              background: paper,
              border,
              fontSize: 28,
            }}
          >
            UF
          </div>
          <div style={{ fontSize: 36 }}>UPFRAME</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              width: 820,
              padding: "22px 44px 48px",
              borderRadius: 28,
              background: paper,
              border,
              fontSize: 68,
              letterSpacing: -2,
            }}
          >
            We design &amp; build
          </div>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              marginTop: -28,
              marginLeft: 44,
              padding: "8px 44px",
              borderRadius: 28,
              background: lilac,
              border,
              boxShadow: shadow,
              fontSize: 68,
              letterSpacing: -2,
            }}
          >
            digital products
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 24 }}>
            Websites, apps and software for businesses. Built properly, launched fast, and looked after.
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 24px",
              borderRadius: 14,
              background: lime,
              border,
              fontSize: 22,
            }}
          >
            Bhimavaram, India
          </div>
        </div>

        <svg width="170" height="170" viewBox="0 0 100 100" style={{ position: "absolute", top: 70, right: 80 }}>
          <path d={`${star} Z`} fill={coral} stroke={ink} strokeWidth="3" strokeLinejoin="round" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
