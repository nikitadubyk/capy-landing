import type { Metadata } from "next";
import type { PostMeta } from "./blog";
import {
  absoluteUrl,
  postPath,
  previewUrl,
  siteName,
  staticPages,
} from "./site";

export function pageMetadata(
  page: keyof typeof staticPages | PostMeta,
): Metadata {
  const { path, title, description, preview, publishedTime } =
    typeof page === "string"
      ? { ...staticPages[page], preview: page, publishedTime: undefined }
      : {
          path: postPath(page.slug),
          title: page.seoTitle,
          description: page.description,
          preview: page.slug,
          publishedTime: page.date,
        };
  const url = absoluteUrl(path);
  const image = {
    url: previewUrl(preview),
    width: 1200,
    height: 630,
    alt: title,
  };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      ...(publishedTime
        ? { type: "article", publishedTime }
        : { type: "website" }),
      title,
      description,
      siteName,
      locale: "ru_RU",
      url,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}
