import type { MetadataRoute } from "next";
import { categoryEcosystems } from "@/data/projects";

export const dynamic = "force-static";

const SITE_URL = "https://JAW12.github.io";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
    // Canonical category URLs only; alias slugs (e.g. /projects/ai-automation)
    // point their canonical tag here and are intentionally omitted.
    ...categoryEcosystems.map((category) => ({
      url: `${SITE_URL}/projects/${category.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
