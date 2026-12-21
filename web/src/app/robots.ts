import type { MetadataRoute } from "next";
import { SCHOOL } from "@/data/school";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/admin",
    },
    sitemap: `${SCHOOL.siteUrl}/sitemap.xml`,
  };
}
