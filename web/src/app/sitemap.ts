import type { MetadataRoute } from "next";
import { SCHOOL } from "@/data/school";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/academics",
    "/campus",
    "/admissions",
    "/notices",
    "/gallery",
    "/faculty",
    "/careers",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${SCHOOL.siteUrl}${route}`,
    changeFrequency: route === "/notices" ? "daily" : "weekly",
    priority: route === "" ? 1 : route === "/admissions" ? 0.9 : 0.8,
  }));
}
