import type { MetadataRoute } from "next";
import { N } from "@/lib/niche";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${N.siteUrl}/sitemap.xml` };
}
