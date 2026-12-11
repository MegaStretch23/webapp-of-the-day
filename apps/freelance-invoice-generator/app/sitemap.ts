import type { MetadataRoute } from "next";
import { N } from "@/lib/niche";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${N.siteUrl}/`, lastModified: now },
    { url: `${N.siteUrl}/guide`, lastModified: now },
  ];
}
