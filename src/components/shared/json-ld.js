const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "NextJS Master",
  description:
    "Generate a focused Next.js project from the stack and capabilities you choose. Define the project before you generate it. Supports TypeScript, JavaScript, Tailwind CSS, shadcn/ui, Redux Toolkit, Motion, and more.",
  url: "https://nextjs-master.dev",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Cross-platform",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  author: {
    "@type": "Organization",
    name: "NextJS Master",
    url: "https://nextjs-master.dev",
  },
  softwareVersion: "latest",
  downloadUrl: "https://www.npmjs.com/package/nextjs-master-setup",
  installUrl: "https://www.npmjs.com/package/nextjs-master-setup",
  screenshot: "/og",
  featureList: [
    "TypeScript and JavaScript support",
    "Tailwind CSS v4 and Global CSS",
    "shadcn/ui integration",
    "Redux Toolkit and Zustand",
    "Motion animations",
    "Lenis smooth scroll",
    "Theme support",
    "Conditional capability generation",
    "Validated project output",
  ],
};

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
