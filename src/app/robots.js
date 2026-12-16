import { siteConfig } from "@/config/site";

const isPreviewDeployment = process.env.VERCEL_ENV === "preview";

export default function robots() {
  if (isPreviewDeployment) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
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
