import type { MetadataRoute } from "next";

const siteUrl = "https://www.foodlink.store";
const riceSlugs = [
  "1121-kainat-double-steam-basmati",
  "super-kernal",
  "super-kernal-polish",
  "super-basmati",
  "adhwar-rice",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: siteUrl, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/rice`, lastModified, changeFrequency: "weekly", priority: 0.95 },
    ...riceSlugs.map((slug) => ({
      url: `${siteUrl}/rice/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    { url: `${siteUrl}/brands`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/build-order`, lastModified, changeFrequency: "monthly", priority: 0.7 },
  ];
}
