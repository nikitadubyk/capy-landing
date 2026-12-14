import { Breadcrumbs } from "@/components/blog/breadcrumbs";
import { OrderPanel } from "@/components/blog/order-panel";
import { pageMetadata } from "@/lib/metadata";
import { blogTitle } from "@/lib/site";

import { getAllPosts, topics } from "@/lib/blog";
import { PostCard } from "@/components/blog/card";

export const metadata = pageMetadata("blog");

export default function BlogPage() {
  const posts = getAllPosts();
  const sections = topics
    .map(([id, title]) => ({
      id,
      title,
      articles: posts.filter((post) => post.topic === id),
    }))
    .filter(({ articles }) => articles.length);

  return (
    <main className="min-h-screen bg-ink-950 pt-10 pb-16 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <Breadcrumbs />
        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-4">
            {blogTitle}
          </h1>
          <p className="text-ink-300">
            Подготовка файлов, выбор материалов и примеры работ копицентра в
            Горловке.
          </p>
        </div>

        {!posts.length ? (
          <p className="text-ink-300 text-center py-16">
            Статьи скоро появятся...
          </p>
        ) : (
          <>
            <nav aria-label="Темы блога" className="flex flex-wrap gap-2">
              {sections.map(({ id, title }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="rounded-full bg-ink-800 px-4 py-2 text-sm text-primary-300 hover:bg-ink-700"
                >
                  {title}
                </a>
              ))}
            </nav>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-primary-400">
              <a className="hover:underline" href="/#app">
                Заказать печать
              </a>
              <a className="hover:underline" href="/#contacts">
                Адрес и график
              </a>
            </div>
            {sections.map(({ id, title, articles }) => (
              <section key={id} className="mt-12 scroll-mt-6" id={id}>
                <h2 className="mb-5 text-2xl font-bold text-white">{title}</h2>
                <div className="flex flex-col gap-4">
                  {articles.map((post) => (
                    <PostCard key={post.slug} post={post} />
                  ))}
                </div>
              </section>
            ))}
          </>
        )}
        <OrderPanel />
      </div>
    </main>
  );
}
