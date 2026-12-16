import { siteConfig } from "@/config/site";

const organizationId = siteConfig.url + "#organization";
const websiteId = siteConfig.url + "#website";
const webpageId = siteConfig.url + "#webpage";
const softwareId = siteConfig.url + "#software";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: siteConfig.name,
      url: siteConfig.url,
      logo: {
        "@type": "ImageObject",
        url: siteConfig.url + "/brand/logo/symbol-brass.svg",
        width: 120,
        height: 120,
      },
      sameAs: [siteConfig.links.github, siteConfig.links.npm],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteConfig.url,
      name: siteConfig.name,
      inLanguage: "en",
      publisher: {
        "@id": organizationId,
      },
    },
    {
      "@type": "WebPage",
      "@id": webpageId,
      url: siteConfig.url,
      name: siteConfig.title,
      description: siteConfig.description,
      inLanguage: "en",
      isPartOf: {
        "@id": websiteId,
      },
      about: {
        "@id": softwareId,
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": softwareId,
      name: siteConfig.name,
      alternateName: siteConfig.packageName,
      url: siteConfig.url,
      description: siteConfig.description,
      applicationCategory: "DeveloperApplication",
      applicationSubCategory: "Next.js project generator",
      operatingSystem: "Windows, macOS, Linux",
      softwareRequirements:
        "Node.js 20.12.0 or newer and npm, pnpm, Yarn or Bun",
      isAccessibleForFree: true,
      downloadUrl: siteConfig.links.npm,
      featureList: [
        "Generate landing pages, multi-page websites and dashboards",
        "Choose JavaScript or TypeScript",
        "Choose Tailwind CSS v4 or Global CSS",
        "Select Redux Toolkit and Zustand independently",
        "Optionally add TanStack React Query, Motion and Lenis",
        "Optionally add React Hook Form and Zod",
        "Generate selected shadcn/ui primitives with Tailwind CSS v4",
        "Validate generated files, dependencies and production builds",
      ],
      publisher: {
        "@id": organizationId,
      },
      mainEntityOfPage: {
        "@id": webpageId,
      },
    },
  ],
};

function serializeStructuredData(value) {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: serializeStructuredData(structuredData),
      }}
    />
  );
}
