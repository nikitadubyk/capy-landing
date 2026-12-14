import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { absoluteUrl, postPath, staticPages } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...Object.values(staticPages).map(({ path }) => ({
      url: absoluteUrl(path),
    })),
    ...getAllPosts().map(({ slug, updated }) => ({
      url: absoluteUrl(postPath(slug)),
      ...(updated && { lastModified: updated }),
    })),
  ];
}
