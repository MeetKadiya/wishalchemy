import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { TEMPLATE_CATALOG } from "@/templates/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/templates", "/support", "/legal/privacy", "/legal/terms", "/legal/refunds", "/legal/hosting"];
  return [
    ...staticRoutes.map((route) => ({
      url: `${SITE_CONFIG.url}${route}`,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.7,
    })),
    ...TEMPLATE_CATALOG.map((tpl) => ({
      url: `${SITE_CONFIG.url}/templates/${tpl.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
