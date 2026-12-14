import Link from "next/link";
import { postPath } from "@/lib/site";
import { PostTags } from "./post-tags";
import { formatPostDate, type PostMeta } from "@/lib/blog";

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link
      href={postPath(post.slug)}
      className="group block bg-ink-900/60 border border-ink-800/50 hover:border-primary-500/30 rounded-2xl p-6 transition-all hover:-translate-y-0.5"
    >
      <PostTags tags={post.tags} className="mb-3" />
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">
        {post.title}
      </h3>

      <p className="text-ink-300 text-sm leading-relaxed mb-4">
        {post.description}
      </p>

      <div className="flex items-center justify-between text-xs text-ink-300">
        <time dateTime={post.date}>{formatPostDate(post.date)}</time>
        <span>{post.readingTime}</span>
      </div>
    </Link>
  );
}
