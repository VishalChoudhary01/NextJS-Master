import "./globals.css";
import { Providers } from "./providers";
import { ServiceWorkerRegister } from "@/components/shared/sw-register";
import { JsonLd } from "@/components/shared/json-ld";
import { siteConfig } from "@/config/site";

/* ── SEO Metadata ───────────────────────────────────────── */

export const metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },

  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.author }],
  creator: siteConfig.author,
  publisher: siteConfig.author,

  robots: {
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

  alternates: {
    canonical: siteConfig.url,
  },

  /* ── OpenGraph ─────────────────────────────────────────── */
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
        alt: `${siteConfig.name} — Adaptive Next.js Project Generator`,
        type: "image/png",
      },
    ],
  },

  /* ── Twitter ───────────────────────────────────────────── */
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: "@nextjsmastersetup",
  },

  /* ── Icons ─────────────────────────────────────────────── */
  icons: {
    icon: [
      { url: "/images/logo/favicon.ico", sizes: "any" },
      { url: "/images/logo/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/images/logo/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/images/logo/favicon.ico",
    apple: [
      { url: "/images/logo/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },

  /* ── PWA ───────────────────────────────────────────────── */
  manifest: "/manifest.json",
  other: {
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "theme-color": "#2563eb",
  },

  /* ── Application ───────────────────────────────────────── */
  applicationName: siteConfig.name,
  referrer: "origin-when-cross-origin",
  category: "developer tools",
};

/* ── Layout ───────────────────────────────────────────────── */

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <JsonLd />
        <Providers>
          <ServiceWorkerRegister />
          <main id="main-content">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
