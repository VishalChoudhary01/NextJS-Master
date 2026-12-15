import { ImageResponse } from "next/og";

export const runtime = "edge";

const lightPalette = {
  primary: "#765300",
  secondary: "#A17A27",
};

const darkPalette = {
  primary: "#EBC45D",
  secondary: "#C39A43",
};

function generateIcon(size, theme, isMaskable = false) {
  const palette = theme === "dark" ? darkPalette : lightPalette;
  const markScale = isMaskable ? 0.64 : size <= 32 ? 0.92 : 0.82;
  const markSize = Math.round(size * markScale);

  return new ImageResponse(
    (
      <div
        style={{
          width: size + "px",
          height: size + "px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "transparent",
        }}
      >
        <svg
          viewBox="10 10 80 80"
          width={markSize}
          height={markSize}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M14 14H32V86H14Z" fill={palette.primary} />
          <path d="M25 14H44L87 86H68Z" fill={palette.secondary} />
          <path d="M70 14H88V86H70Z" fill={palette.primary} />
        </svg>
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
  const requestedSize = Number.parseInt(searchParams.get("size") || "192", 10);
  const theme = searchParams.get("theme") === "dark" ? "dark" : "light";
  const isMaskable = searchParams.get("maskable") === "true";

  const validSizes = [16, 32, 72, 96, 128, 144, 152, 180, 192, 384, 512];
  const size = validSizes.includes(requestedSize) ? requestedSize : 192;

  return generateIcon(size, theme, isMaskable);
}
