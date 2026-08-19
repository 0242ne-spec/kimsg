import type { MetadataRoute } from "next";
import { pressReleases } from "@/data/member";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://ggc-kimseunggi.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/profile", "/press", "/activity", "/contact"].map(
    (path) => ({
      url: `${BASE_URL}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    }),
  );

  const pressRoutes = pressReleases.map((p) => ({
    url: `${BASE_URL}/press/${p.id}`,
    lastModified: new Date(p.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...pressRoutes];
}
