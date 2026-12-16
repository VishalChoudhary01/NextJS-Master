import { siteConfig } from "@/config/site";

export default function sitemap() {
  if (process.env.VERCEL_ENV === "preview") {
    return [];
  }

  return [
    {
      url: siteConfig.url + "/",
    },
  ];
}
