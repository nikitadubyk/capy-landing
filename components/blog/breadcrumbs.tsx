import Link from "next/link";
import { absoluteUrl, postPath } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import type { PostMeta } from "@/lib/blog";

export function Breadcrumbs({ post }: { post?: PostMeta }) {
  const items = [
    { name: "Главная", href: "/" },
    { name: "Блог", href: "/blog" },
  ];
  if (post) items.push({ name: post.seoTitle, href: postPath(post.slug) });

  return (
    <nav aria-label="Хлебные крошки" className="mb-8 text-sm text-ink-200">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map(({ name, href }, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            item: absoluteUrl(href),
          })),
        }}
      />
      <ol className="flex flex-wrap gap-x-3 gap-y-1">
        {items.map(({ name, href }, i) => (
          <li key={href} className="flex gap-3">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === items.length - 1 ? (
              <span aria-current="page">{name}</span>
            ) : (
              <Link href={href} className="text-primary-400 hover:underline">
                {name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
