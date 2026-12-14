import type { MDXComponents } from "mdx/types";
import { LazyImage } from "@/components/lazy-image";
import { botUrl, botName, managerUrl, vkMessageUrl, mapUrls } from "@/lib/site";
import type { ComponentProps } from "react";

function ArticleLink(props: ComponentProps<"a">) {
  const external = props.href?.startsWith("http");
  return (
    <a
      className="text-primary-400 hover:text-primary-300 underline underline-offset-2 transition-colors"
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      {...props}
    />
  );
}

export const mdxComponents: MDXComponents = {
  table: (props) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-ink-700">
      <table className="w-full text-left text-sm text-ink-100" {...props} />
    </div>
  ),
  th: (props) => <th scope="col" className="bg-ink-800 px-3 py-3" {...props} />,
  td: (props) => (
    <td className="border-t border-ink-700 px-3 py-3" {...props} />
  ),
  h1: (props) => (
    <h1 className="text-3xl font-bold text-white mt-10 mb-4" {...props} />
  ),
  h2: (props) => (
    <h2
      className="text-2xl font-bold text-white mt-8 mb-3 border-b border-ink-800 pb-2"
      {...props}
    />
  ),
  h3: (props) => (
    <h3 className="text-xl font-semibold text-white mt-6 mb-2" {...props} />
  ),
  p: (props) => <p className="text-ink-300 leading-relaxed mb-4" {...props} />,
  ul: (props) => (
    <ul
      className="list-disc list-inside text-ink-300 space-y-1 mb-4 ml-2"
      {...props}
    />
  ),
  ol: (props) => (
    <ol
      className="list-decimal list-inside text-ink-300 space-y-1 mb-4 ml-2"
      {...props}
    />
  ),
  li: (props) => <li className="leading-relaxed" {...props} />,
  strong: (props) => <strong className="text-white font-semibold" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="border-l-4 border-primary-500 pl-4 my-4 text-ink-400 italic"
      {...props}
    />
  ),
  code: (props) => (
    <code
      className="bg-ink-800 text-primary-300 px-1.5 py-0.5 rounded text-sm font-mono"
      {...props}
    />
  ),
  pre: (props) => (
    <pre
      className="bg-ink-900 border border-ink-700 rounded-xl p-4 overflow-x-auto text-sm mb-4"
      {...props}
    />
  ),
  a: ArticleLink,
  BotLink: ({ children }) => (
    <ArticleLink href={botUrl}>{children ?? `@${botName}`}</ArticleLink>
  ),
  ContactLinks: () => (
    <>
      <ArticleLink href={managerUrl}>Telegram</ArticleLink> или{" "}
      <ArticleLink href={vkMessageUrl}>ВКонтакте</ArticleLink>
    </>
  ),
  YandexMapLink: () => (
    <ArticleLink href={mapUrls.yandex} data-route="yandex">
      Открыть адрес в Яндекс Картах
    </ArticleLink>
  ),
  img: ({ src, alt }) =>
    src ? (
      <span className="block my-6 rounded-xl overflow-hidden">
        <LazyImage
          sizes="(max-width: 720px) 100vw, 672px"
          width={800}
          height={450}
          src={src}
          alt={alt ?? ""}
          className="w-full object-cover"
        />
      </span>
    ) : null,
};
