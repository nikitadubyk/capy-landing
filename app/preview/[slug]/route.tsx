import { readFileSync } from "node:fs";
import path from "node:path";
import satori from "satori";
import sharp from "sharp";

import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { address, isStaticPage, staticPages, siteName } from "@/lib/site";

export const dynamicParams = false;
export const dynamic = "force-static";

export function generateStaticParams() {
  return [
    ...Object.keys(staticPages),
    ...getAllPosts().map((post) => post.slug),
  ].map((slug) => ({ slug }));
}

function font(subset: string) {
  return readFileSync(
    path.join(
      process.cwd(),
      "node_modules/@fontsource/roboto/files",
      `roboto-${subset}-700-normal.woff`,
    ),
  );
}

export async function GET(
  _request: Request,
  { params }: { params: { slug: string } },
) {
  const { slug } = params;
  const title = isStaticPage(slug)
    ? staticPages[slug].title
    : getPostBySlug(slug)?.seoTitle;
  if (!title) return new Response(null, { status: 404 });

  const svg = await satori(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 80px",
        background: "#13141c",
        color: "white",
        borderTop: "16px solid #f49038",
        fontFamily: "latin, cyrillic",
        fontWeight: 700,
      }}
    >
      <div style={{ display: "flex", fontSize: 36, color: "#f49038" }}>
        {siteName}
      </div>
      <div style={{ display: "flex", fontSize: 78, lineHeight: 1.12 }}>
        {title}
      </div>
      <div style={{ display: "flex", fontSize: 34, color: "#c3c5cd" }}>
        {address}
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: ["latin", "cyrillic"].map((subset) => ({
        name: subset,
        data: font(subset),
        weight: 700 as const,
      })),
    },
  );
  const image = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(image), {
    headers: { "Content-Type": "image/png" },
  });
}
