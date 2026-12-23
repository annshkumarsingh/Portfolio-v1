import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const runtime = "edge";
export const alt = `${profile.name} | ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: "72px 80px",
          backgroundColor: "#09090b",
          color: "#f4f4f5",
          fontFamily: "system-ui, sans-serif",
          borderTop: "4px solid #10b981",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontSize: "20px",
              color: "#10b981",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            annshkumarsingh.vercel.app
          </span>
          <span
            style={{
              fontSize: "18px",
              color: "#71717a",
              border: "1px solid #27272a",
              padding: "6px 14px",
              borderRadius: "6px",
            }}
          >
            AKS
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              fontSize: "30px",
              color: "#a1a1aa",
              letterSpacing: "-0.02em",
            }}
          >
            {profile.role}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "48px",
            borderTop: "1px solid #202026",
            paddingTop: "28px",
          }}
        >
          {[
            ["500K+", "IP records / day"],
            ["77%", "Lower API latency"],
            ["92%", "Faster page creation"],
            ["12,500", "Images optimized"],
          ].map(([value, label]) => (
            <div
              key={label}
              style={{ display: "flex", flexDirection: "column", gap: "4px" }}
            >
              <span
                style={{ fontSize: "32px", fontWeight: 700, color: "#f4f4f5" }}
              >
                {value}
              </span>
              <span style={{ fontSize: "16px", color: "#71717a" }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}

