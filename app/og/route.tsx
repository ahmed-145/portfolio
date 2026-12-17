import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get("title") ?? "I build systems that ship.";
  const subtitle = searchParams.get("subtitle") ?? "Backend & DevOps Engineer";
  const tags = (searchParams.get("tags") ?? "Rust,Python,Kubernetes,Terraform").split(",");

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          backgroundColor: "#FAF9F7",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Content */}
        <div style={{ position: "relative", display: "flex", flexDirection: "column" }}>
          {/* Name label */}
          <div
            style={{
              fontSize: "13px",
              color: "#6B6B66",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              marginBottom: "28px",
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div style={{ width: "28px", height: "2px", backgroundColor: "#E5E2DC" }} />
            Ahmed Mahmoud Abbas
          </div>

          {/* Hash + main headline */}
          <div
            style={{
              fontSize: "72px",
              fontWeight: "bold",
              color: "#14161A",
              lineHeight: "1.05",
              marginBottom: "20px",
              display: "flex",
              alignItems: "baseline",
              gap: "14px",
            }}
          >
            <span>{title}</span>
          </div>

          {/* Subtitle */}
          <div style={{ fontSize: "17px", color: "#14161A", marginBottom: "44px" }}>
            {subtitle}
          </div>

          {/* Tech tags */}
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {tags.slice(0, 6).map((tag) => (
              <div
                key={tag}
                style={{
                  padding: "6px 14px",
                  border: "1px solid #E5E2DC",
                  borderRadius: "6px",
                  fontSize: "13px",
                  color: "#14161A",
                  backgroundColor: "transparent",
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom-right domain */}
        <div
          style={{
            position: "absolute",
            bottom: "46px",
            right: "80px",
            fontSize: "13px",
            color: "#6B6B66",
            letterSpacing: "0.05em",
          }}
        >
          portfolio-azure-beta-0b60zh90oz.vercel.app
        </div>

      </div>
    ),
    { width: 1200, height: 630 }
  );
}
