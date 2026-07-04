import { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/utils";
import { livestock } from "@/data/livestock";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "#livestock", "#about", "#faq", "#contact"].map(
    (path) => ({
      url: `${SITE_CONFIG.url}/${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })
  );

  const livestockRoutes = livestock.map((item) => ({
    url: `${SITE_CONFIG.url}/#${item.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...routes, ...livestockRoutes];
}
