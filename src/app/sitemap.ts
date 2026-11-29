import type { MetadataRoute } from "next";
import { work } from "@/content/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...work.map((w) => "/work/" + w.slug)].map((path) => ({
    url: "https://kriisht.vercel.app" + path,
  }));
}
