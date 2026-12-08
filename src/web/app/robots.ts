import type { MetadataRoute } from "next";
import { site } from "@plinth/site";

const robots = (): MetadataRoute.Robots => ({
  rules: [
    {
      userAgent: "*",
      allow: "/",
      disallow: ["/api"],
    },
  ],
  sitemap: `${site.url}/sitemap.xml`,
  host: site.url,
});

export default robots;
