import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";
export const dynamic = "force-static";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          color: "#172033",
          background: "linear-gradient(135deg, #f3f0ff 0%, #ffffff 58%, #dff2ff 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: "0.12em",
            color: "#6658df",
          }}
        >
          MARCIO MONZON
        </div>
        <div
          style={{
            maxWidth: "900px",
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: "-0.05em",
          }}
        >
          Desarrollo, arquitectura y liderazgo técnico.
        </div>
        <div style={{ fontSize: 28, color: "#667085" }}>
          Pensar · Diseñar · Construir
        </div>
      </div>
    ),
    size,
  );
}
