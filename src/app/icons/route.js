import { ImageResponse } from "next/og";

export const runtime = "edge";

const lightPalette = { primary: "#765300", secondary: "#A17A27" };
const darkPalette = { primary: "#EBC45D", secondary: "#C39A43" };

function generateIcon(size, theme, isMaskable = false) {
  const palette = theme === "dark" ? darkPalette : lightPalette;
  const markScale = isMaskable ? 0.7 : size <= 32 ? 0.96 : 0.84;
  const markSize = Math.round(size * markScale);

  return new ImageResponse(
    (
      <div style={{ width: size + "px", height: size + "px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
        <svg viewBox="0 0 120 120" width={markSize} height={markSize} fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M14 40 C14 30 24 24 33 29 L108 72.5 V101 L14 56.2 Z" fill={palette.primary} />
          <path d="M14 53 L31 63 L31 101 L14 111 Z" fill={palette.primary} />
          <path d="M41.25 66 L49.75 76 L49.75 107 L41.25 97 Z" fill={palette.secondary} />
          <path d="M75.5 28.5 L82.5 20 L82.5 49 L75.5 41.5 Z" fill={palette.secondary} />
          <path d="M91 14 L108 4.5 V63 L91 53 Z" fill={palette.primary} />
        </svg>
      </div>
    ),
    { width: size, height: size }
  );
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const requestedSize = Number.parseInt(searchParams.get("size") || "192", 10);
  const theme = searchParams.get("theme") === "dark" ? "dark" : "light";
  const isMaskable = searchParams.get("maskable") === "true";
  const validSizes = [16, 32, 72, 96, 128, 144, 152, 180, 192, 384, 512];
  const size = validSizes.includes(requestedSize) ? requestedSize : 192;
  return generateIcon(size, theme, isMaskable);
}
