import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0d0f12",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Subtle grid pattern */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.04,
            backgroundImage:
              "linear-gradient(#dee3e9 1px, transparent 1px), linear-gradient(90deg, #dee3e9 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Top accent line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "3px",
            background: "linear-gradient(90deg, transparent, #60a5fa, transparent)",
          }}
        />

        {/* Eyebrow */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "24px",
            zIndex: 1,
          }}
        >
          <div
            style={{
              width: "32px",
              height: "2px",
              background: "#60a5fa",
              borderRadius: "1px",
            }}
          />
          <span
            style={{
              fontSize: "14px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: "#60a5fa",
              textTransform: "uppercase",
            }}
          >
            Next.js Project Generator
          </span>
        </div>

        {/* Headline */}
        <h1
          style={{
            fontSize: "52px",
            fontWeight: 800,
            lineHeight: 1.1,
            color: "#f5f7fa",
            letterSpacing: "-0.02em",
            margin: 0,
            zIndex: 1,
          }}
        >
          Build the Next.js project{"\n"}
          <span style={{ color: "#60a5fa" }}>you actually need.</span>
        </h1>

        {/* Supporting text */}
        <p
          style={{
            fontSize: "20px",
            lineHeight: 1.6,
            color: "#98a2b3",
            marginTop: "24px",
            maxWidth: "700px",
            zIndex: 1,
          }}
        >
          Choose your stack, capabilities, and architecture.{"\n"}
          Generate a validated foundation.
        </p>

        {/* Bottom row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginTop: "auto",
            zIndex: 1,
          }}
        >
          {/* Brand */}
          <span
            style={{
              fontSize: "16px",
              fontWeight: 700,
              color: "#f5f7fa",
              letterSpacing: "-0.01em",
            }}
          >
            NextJS Master
          </span>

          {/* Separator */}
          <div
            style={{
              width: "4px",
              height: "4px",
              borderRadius: "50%",
              background: "#98a2b3",
              opacity: 0.4,
            }}
          />

          {/* npm badge */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 14px",
              borderRadius: "6px",
              border: "1px solid #2b323c",
              background: "#1b2028",
            }}
          >
            <span
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#98a2b3",
              }}
            >
              npm
            </span>
          </div>

          {/* Verified dot */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              marginLeft: "auto",
            }}
          >
            <div
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#2dd4bf",
              }}
            />
            <span
              style={{
                fontSize: "13px",
                color: "#98a2b3",
              }}
            >
              Validated output
            </span>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: "Inter",
          data: await fetch(
            "https://raw.githubusercontent.com/rsms/inter/master/docs/font-files/InterVariable.woff2"
          ).then((res) => res.arrayBuffer()),
          style: "normal",
          weight: "100 900",
        },
      ],
    }
  );
}
