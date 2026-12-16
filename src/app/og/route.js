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
          justifyContent: "space-between",
          padding: "58px 72px",
          position: "relative",
          overflow: "hidden",
          color: "#F2F0E9",
          background:
            "radial-gradient(ellipse at 82% 35%, rgba(195,154,67,0.16), transparent 34%), radial-gradient(ellipse at 12% 100%, rgba(161,122,39,0.12), transparent 38%), linear-gradient(118deg, #14130F 0%, #191812 58%, #10100E 100%)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.08,
            backgroundImage:
              "linear-gradient(rgba(235,196,93,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(235,196,93,0.22) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 72,
            right: 72,
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, rgba(235,196,93,0.7), transparent)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -120,
            top: 82,
            width: 560,
            height: 560,
            border: "1px solid rgba(195,154,67,0.16)",
            borderRadius: "50%",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -42,
            top: 160,
            width: 400,
            height: 400,
            border: "1px solid rgba(195,154,67,0.13)",
            borderRadius: "50%",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            zIndex: 1,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <svg
              width="56"
              height="56"
              viewBox="0 0 120 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="brand-main" x1="14" y1="14" x2="108" y2="108" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#EBC45D" />
                  <stop offset="1" stopColor="#C39A43" />
                </linearGradient>
                <linearGradient id="brand-secondary" x1="41" y1="20" x2="83" y2="107" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#C39A43" />
                  <stop offset="1" stopColor="#EBC45D" />
                </linearGradient>
              </defs>
              <path d="M14 40 C14 30 24 24 33 29 L108 72.5 V101 L14 56.2 Z" fill="url(#brand-main)" />
              <path d="M14 53 L31 63 L31 101 L14 111 Z" fill="url(#brand-main)" />
              <path d="M41.25 66 L49.75 76 L49.75 107 L41.25 97 Z" fill="url(#brand-secondary)" />
              <path d="M75.5 28.5 L82.5 20 L82.5 49 L75.5 41.5 Z" fill="url(#brand-secondary)" />
              <path d="M91 14 L108 4.5 V63 L91 53 Z" fill="url(#brand-main)" />
            </svg>
            <div style={{ display: "flex", alignItems: "baseline", gap: 9, fontSize: 31, letterSpacing: "-1.4px" }}>
              <span style={{ fontWeight: 500, color: "#F2F0E9" }}>NextJS</span>
              <span style={{ fontWeight: 600, color: "#EBC45D" }}>Master</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              border: "1px solid rgba(235,196,93,0.3)",
              borderRadius: 3,
              padding: "10px 14px",
              color: "#D8C18C",
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "2px",
            }}
          >
            DEVELOPER TOOLING
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", zIndex: 1, marginTop: 14 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 11,
              color: "#C39A43",
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "3.2px",
              textTransform: "uppercase",
            }}
          >
            <div style={{ width: 28, height: 1, background: "#C39A43" }} />
            CONDITIONAL NEXT.JS PROJECT GENERATOR
          </div>

          <h1
            style={{
              display: "flex",
              flexDirection: "column",
              maxWidth: 930,
              margin: "26px 0 0",
              fontSize: 65,
              lineHeight: 1.05,
              fontWeight: 700,
              letterSpacing: "-3px",
              color: "#F2F0E9",
            }}
          >
            <span>Build the Next.js project</span>
            <span style={{ color: "#EBC45D" }}>you actually need.</span>
          </h1>

          <p
            style={{
              margin: "24px 0 0",
              maxWidth: 780,
              color: "#B6B1A4",
              fontSize: 22,
              lineHeight: 1.55,
            }}
          >
            Choose your project type, language, styling and integrations.
            Generate a matching architecture, then validate it before handoff.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(195,154,67,0.26)",
            paddingTop: 22,
            zIndex: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              color: "#E9E1CE",
              fontSize: 17,
              fontFamily: "monospace",
            }}
          >
            <span style={{ color: "#EBC45D" }}>›</span>
            npx nextjs-master-setup@latest my-project
          </div>
          <div style={{ color: "#AFA58D", fontSize: 14, letterSpacing: "1px" }}>
            nextjs-master-setup · npm
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: {
        "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      },
    }
  );
}
