import { siteConfig } from "@/config/site";

const isPreviewDeployment = process.env.VERCEL_ENV === "preview";

export default function robots() {
  if (isPreviewDeployment) {
    // Let crawlers read the page-level noindex directive on preview URLs.
    return {
      rules: {
        userAgent: "*",
        allow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: siteConfig.url + "/sitemap.xml",
  };
}
