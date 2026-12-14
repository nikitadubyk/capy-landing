import Link from "next/link";
import { getRelatedPosts, type PostMeta } from "@/lib/blog";
import { postPath } from "@/lib/site";
export function RelatedPosts({ post }: { post: PostMeta }) {
  const related = getRelatedPosts(post);
  if (!related.length) return null;
  return (
    <section aria-labelledby="related">
      <h2 id="related" className="text-xl font-bold text-white">
        Читайте также
      </h2>
      <ul className="mt-4 grid sm:grid-cols-2 gap-3">
        {related.map(({ slug, seoTitle }) => (
          <li key={slug}>
            <Link
              href={postPath(slug)}
              className="block h-full p-5 rounded-xl bg-ink-900 text-primary-400 hover:underline"
            >
              {seoTitle} →
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
