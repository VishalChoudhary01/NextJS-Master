import "./globals.css";
import { Instrument_Sans, IBM_Plex_Mono } from "next/font/google";
import { ThemeProvider } from "@/lib/theme/theme-provider";
import { Providers } from "./providers";
import { BrandIntroProvider } from "@/components/shared/brand-intro-provider";
import { ServiceWorkerRegister } from "@/components/shared/sw-register";
import { JsonLd } from "@/components/shared/json-ld";
import { siteConfig } from "@/config/site";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});
const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const isPreviewDeployment = process.env.VERCEL_ENV === "preview";

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: "%s | " + siteConfig.name,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.author }],
  creator: siteConfig.author,
  publisher: siteConfig.name,
  applicationName: siteConfig.name,
  category: "developer tools",
  referrer: "origin-when-cross-origin",
  alternates: {
    canonical: siteConfig.url,
  },
  robots: isPreviewDeployment
    ? {
        index: false,
        follow: false,
      }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "NextJS Master — Custom Next.js Project Generator",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  icons: {
    icon: [
      {
        url: "/brand/icons/favicon-light.svg?v=6",
        type: "image/svg+xml",
        sizes: "any",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/brand/icons/favicon.svg?v=6",
        type: "image/svg+xml",
        sizes: "any",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icons?size=16&theme=light&v=6",
        type: "image/png",
        sizes: "16x16",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icons?size=16&theme=dark&v=6",
        type: "image/png",
        sizes: "16x16",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icons?size=32&theme=light&v=6",
        type: "image/png",
        sizes: "32x32",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icons?size=32&theme=dark&v=6",
        type: "image/png",
        sizes: "32x32",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    shortcut: [
      {
        url: "/brand/icons/favicon.svg?v=6",
        type: "image/svg+xml",
      },
    ],
    apple: [
      {
        url: "/icons?size=180&theme=light&background=true&v=6",
        type: "image/png",
        sizes: "180x180",
      },
    ],
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "NextJS Master",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF8F3" },
    { media: "(prefers-color-scheme: dark)", color: "#14130F" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={instrumentSans.variable + " " + ibmPlexMono.variable}>
        <JsonLd />
        <script async src="/theme-bootstrap.js" blocking="render" />
        <noscript>
          <style>
            {
              ".brand-intro-loader{display:none!important}[data-brand-logo-target]{visibility:visible!important}.hero-intro-content,.hero-intro-content *,.hero-intro-preview{opacity:1!important;transform:none!important;filter:none!important}"
            }
          </style>
        </noscript>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          enableColorScheme
          storageKey="theme"
        >
          <Providers>
            <ServiceWorkerRegister />
            <BrandIntroProvider>
              <main id="main-content">{children}</main>
            </BrandIntroProvider>
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
