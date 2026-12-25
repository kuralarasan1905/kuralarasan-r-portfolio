import type { MetadataRoute } from "next";
import { projects } from "@/components/projects";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/hire", ...projects.map((p) => `/work/${p.slug}`)].map((path) => ({ url: SITE_URL + path }));
}
