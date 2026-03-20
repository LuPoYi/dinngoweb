import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://dinngo.co", lastModified: new Date(), priority: 1 },
    { url: "https://dinngo.co/careers", lastModified: new Date(), priority: 0.8 },
  ];
}
