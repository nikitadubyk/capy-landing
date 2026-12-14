import Link from "next/link";
import remarkGfm from "remark-gfm";
import { Breadcrumbs } from "@/components/blog/breadcrumbs";
import { OrderPanel } from "@/components/blog/order-panel";
import { PostTags } from "@/components/blog/post-tags";
import { RelatedPosts } from "@/components/blog/related-posts";
import { JsonLd } from "@/components/json-ld";
import {
  absoluteUrl,
  businessName,
  businessId,
  postPath,
  previewUrl,
} from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";

import { formatPostDate, getAllPosts, getPostBySlug } from "@/lib/blog";
import { mdxComponents } from "@/components/blog/mdx";

const publisher = {
  "@type": "Organization",
  "@id": businessId,
  name: businessName,
  url: absoluteUrl("/"),
};

interface Props {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();
  return pageMetadata(post);
}

export default function PostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  return (
    <main className="min-h-screen bg-ink-950 pt-10 pb-16 px-4 sm:px-6">
      <article className="max-w-2xl mx-auto">
        <Breadcrumbs post={post} />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            mainEntityOfPage: absoluteUrl(postPath(post.slug)),
            headline: post.title,
            description: post.description,
            datePublished: post.date,
            dateModified: post.updated,
            author: publisher,
            publisher,
            image: previewUrl(post.slug),
            inLanguage: "ru",
          }}
        />

        <PostTags tags={post.tags} className="mb-4" />
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-300 mb-10 pb-8 border-b border-ink-800">
          <Link href="/" className="text-primary-400 hover:underline">
            {businessName}
          </Link>
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          <span>·</span>
          <span>{post.readingTime}</span>
        </div>

        <div className="prose-custom">
          <MDXRemote
            source={post.content}
            components={mdxComponents}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
          />
        </div>

        <OrderPanel action={post.action} />
        <RelatedPosts post={post} />
        <div className="mt-12 pt-8 border-t border-ink-800">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 bg-ink-800 hover:bg-ink-700 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-colors"
          >
            ← Вернуться к блогу
          </Link>
        </div>
      </article>
    </main>
  );
}
