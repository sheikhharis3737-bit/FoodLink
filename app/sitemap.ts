import type { MetadataRoute } from "next";

const siteUrl = "https://www.foodlink.store";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/brands`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/build-order`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
