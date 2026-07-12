import { ImageResponse } from "next/og";

export const alt = "UPFRAME — websites & apps, built by students";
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
          justifyContent: "space-between",
          background: "#111013",
          color: "#f4f2ee",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 9999,
              background: "#7c5cff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 800,
              color: "#fff",
            }}
          >
            UF
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>UPFRAME</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -2,
              maxWidth: 980,
            }}
          >
            <span>We design &amp; build&nbsp;</span>
            <span style={{ color: "#9d86ff" }}>digital products</span>
          </div>
          <div style={{ fontSize: 30, color: "#b9b6b0", maxWidth: 820 }}>
            Fast, modern websites and apps for real businesses — built by a small student team from Bhimavaram.
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <div style={{ width: 14, height: 14, borderRadius: 9999, background: "#d4f242" }} />
          <div style={{ fontSize: 24, color: "#b9b6b0", letterSpacing: 2, textTransform: "uppercase" }}>
            Built by students. Shipped like professionals.
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
