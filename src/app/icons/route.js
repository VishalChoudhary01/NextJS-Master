import { ImageResponse } from "next/og";

export const runtime = "edge";

function generateIcon(size, isMaskable = false) {
  const padding = isMaskable ? size * 0.15 : 0;
  const innerSize = size - padding * 2;
  const radius = innerSize * 0.18;

  return new ImageResponse(
    (
      <div
        style={{
          width: `${size}px`,
          height: `${size}px`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: isMaskable ? "transparent" : "#2563eb",
          padding: `${padding}px`,
        }}
      >
        <div
          style={{
            width: `${innerSize}px`,
            height: `${innerSize}px`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: `${radius}px`,
            background: "#2563eb",
          }}
        >
          <svg
            viewBox="0 0 32 32"
            width={innerSize * 0.55}
            height={innerSize * 0.55}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Stylized N mark */}
            <path
              d="M8 24V8h3.5l8.5 11V8H23v16h-3.5L11 13v11H8z"
              fill="white"
            />
          </svg>
        </div>
      </div>
    ),
    {
      width: size,
      height: size,
    }
  );
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const size = parseInt(searchParams.get("size") || "192", 10);
  const maskable = searchParams.get("maskable") === "true";

  // Validate size
  const validSizes = [72, 96, 128, 144, 152, 192, 384, 512];
  const iconSize = validSizes.includes(size) ? size : 192;

  return generateIcon(iconSize, maskable);
}
