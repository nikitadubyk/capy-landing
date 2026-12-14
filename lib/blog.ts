import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { isStaticPage } from "./site";

const postsDir = path.join(process.cwd(), "content/blog");
export const topics = [
  ["documents", "Документы и копии"],
  ["portraits", "Фото на документы"],
  ["photos", "Фотопечать и реставрация"],
  ["design", "Визитки, реклама и сувениры"],
  ["other", "Другие материалы"],
] as const;

const actions = ["print", "visit", "quote"] as const;
const topicIds = topics.map(([id]) => id);

const dateFormat = new Intl.DateTimeFormat("ru-RU", {
  timeZone: "UTC",
  month: "long",
  day: "numeric",
  year: "numeric",
});

export function formatPostDate(date: string) {
  return dateFormat.format(new Date(date));
}

const plural = new Intl.PluralRules("ru");

function getReadingTime(content: string) {
  const minutes = Math.ceil(content.trim().split(/\s+/).length / 200);
  const unit = plural.select(minutes);
  return `${minutes} ${unit === "one" ? "минута" : unit === "few" ? "минуты" : "минут"}`;
}

function parseMdx(file: string) {
  const raw = readFileSync(path.join(postsDir, file), "utf8");
  try {
    return matter(raw);
  } catch (error) {
    throw new Error(
      `${file} — frontmatter: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
}

function readPost(slug: string, slugs: Set<string>) {
  const file = `${slug}.mdx`;
  function invalid(field: string, message: string): never {
    throw new Error(`${file} — ${field}: ${message}`);
  }

  if (!/^[a-z0-9]+(?:[-_][a-z0-9]+)*$/.test(slug) || isStaticPage(slug)) {
    invalid("slug", "недопустимое или зарезервированное имя");
  }

  const { data, content } = parseMdx(file);

  function text(field: string, value: unknown): string {
    if (typeof value !== "string" || !value.trim())
      invalid(field, "нужна непустая строка");
    return value.trim();
  }

  function choice<T extends string>(
    field: string,
    options: readonly T[],
    fallback: T,
  ): T {
    const value = data[field] === undefined ? fallback : data[field];
    const result = options.find((option) => option === value);
    if (!result) invalid(field, `допустимые значения — ${options.join(", ")}`);
    return result;
  }

  function list(field: string): string[] {
    const values: unknown = data[field] === undefined ? [] : data[field];
    if (!Array.isArray(values)) invalid(field, "нужен массив строк");
    const items = values.map((value) => text(field, value));
    if (new Set(items).size !== items.length)
      invalid(field, "повторяющиеся значения");
    return items;
  }

  function dateField(field: string) {
    const value = text(field, data[field]);
    const date = new Date(value);
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
      Number.isNaN(date.getTime()) ||
      date.toISOString().slice(0, 10) !== value
    )
      invalid(field, 'нужна дата в формате "YYYY-MM-DD"');
    return value;
  }

  const title = text("title", data.title);
  const date = dateField("date");
  const updated = data.updated === undefined ? undefined : dateField("updated");
  if (updated && updated < date) invalid("updated", "дата раньше публикации");

  const related = list("related");
  for (const target of related) {
    if (target === slug || !slugs.has(target))
      invalid("related", `недопустимая ссылка на ${target}`);
  }

  return {
    content,
    meta: {
      slug,
      title,
      date,
      updated,
      related,
      seoTitle:
        data.seoTitle === undefined ? title : text("seoTitle", data.seoTitle),
      description: text("description", data.description),
      topic: choice("topic", topicIds, "other"),
      action: choice("action", actions, "print"),
      tags: list("tags"),
      readingTime: getReadingTime(content),
    },
  };
}

export type PostMeta = ReturnType<typeof readPost>["meta"];

function loadBlog() {
  const slugs = new Set(
    readdirSync(postsDir)
      .filter((name) => name.endsWith(".mdx"))
      .map((name) => name.slice(0, -4)),
  );
  const bySlug = new Map(
    Array.from(slugs, (slug) => [slug, readPost(slug, slugs)] as const),
  );
  const posts = Array.from(bySlug.values(), (post) => post.meta).sort((a, b) =>
    b.date.localeCompare(a.date),
  );
  return { posts, bySlug };
}

// MDX is immutable in a production build. Development must pick up edits immediately.
let cached: ReturnType<typeof loadBlog> | undefined;
function blog() {
  if (process.env.NODE_ENV !== "production") return loadBlog();
  return (cached ??= loadBlog());
}

export function getAllPosts() {
  return blog().posts;
}

export function getPostBySlug(slug: string) {
  const post = blog().bySlug.get(slug);
  return post ? { ...post.meta, content: post.content } : null;
}

export function getRelatedPosts(post: PostMeta) {
  const { bySlug } = blog();
  // readPost validates every related slug against this same set.
  return post.related.map((slug) => bySlug.get(slug)!.meta);
}
