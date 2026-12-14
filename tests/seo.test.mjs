import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { parse } from "parse5";
import matter from "gray-matter";
import sharp from "sharp";

const portfolio = JSON.parse(
  readFileSync("components/home/portfolio-data.json", "utf8"),
);

const origin = "https://www.kopicenter-gorlovka.ru";
const build = ".next/server/app";
const file = (name) => readFileSync(`${build}/${name}`, "utf8");
const posts = readdirSync("content/blog")
  .filter((name) => name.endsWith(".mdx"))
  .map((name) => `/blog/${name.slice(0, -4)}`);

function readPage(path) {
  const elements = [];
  function visit(node, related = false, panel) {
    const attrs = Object.fromEntries(
      (node.attrs ?? []).map((a) => [a.name, a.value]),
    );
    if (node.tagName)
      elements.push({
        tag: node.tagName,
        attrs,
        related,
        panel,
        text: node.childNodes?.[0]?.value,
      });
    for (const child of node.childNodes ?? [])
      visit(
        child,
        related || attrs["aria-labelledby"] === "related",
        attrs.role === "tabpanel" ? attrs.id : panel,
      );
  }
  visit(parse(file(`${path === "/" ? "index" : path.slice(1)}.html`)));
  const tags = (name) => elements.filter((e) => e.tag === name);
  const meta = (key) =>
    tags("meta").find(({ attrs }) => (attrs.name ?? attrs.property) === key)
      ?.attrs.content;
  return {
    tags,
    meta,
    ids: new Set(elements.map((e) => e.attrs.id).filter(Boolean)),
    schema: tags("script")
      .filter((e) => e.attrs.type === "application/ld+json")
      .map((e) => JSON.parse(e.text)),
    links: tags("a").map(({ attrs, related }) => ({
      url: new URL(attrs.href, origin + path),
      related,
    })),
  };
}

const pages = new Map(
  ["/", "/blog", ...posts].map((path) => [path, readPage(path)]),
);

test("Sitemap и robots охватывают все публичные страницы", () => {
  const urls = Array.from(
    file("sitemap.xml.body").matchAll(/<loc>(.*?)<\/loc>/g),
    (m) => m[1],
  );
  assert.deepEqual(
    urls.sort(),
    Array.from(pages.keys(), (p) => origin + p).sort(),
  );
  assert.ok(file("robots.txt.body").includes(`Sitemap: ${origin}/sitemap.xml`));
  assert.match(file("_not-found.html"), /name="robots" content="noindex/);
});

test("Заголовки, canonical, Open Graph и JSON-LD в серверном HTML", () => {
  const titles = new Set(),
    descriptions = new Set();
  for (const [path, { tags, meta, schema }] of pages) {
    const url = origin + path;
    const title = tags("title")[0]?.text,
      description = meta("description");
    assert.ok(title && !titles.has(title), path);
    titles.add(title);
    assert.ok(description && !descriptions.has(description), path);
    descriptions.add(description);
    assert.equal(tags("h1").length, 1, path);
    assert.deepEqual(
      tags("link")
        .filter((e) => e.attrs.rel === "canonical")
        .map((e) => new URL(e.attrs.href).href),
      [url],
    );
    assert.equal(meta("robots"), "index, follow", path);
    assert.equal(new URL(meta("og:url")).href, url);
    const preview = path === "/" ? "home" : path.split("/").pop();
    const image = `${origin}/preview/${preview}`;
    assert.equal(meta("og:image"), image);
    assert.equal(meta("twitter:image"), image);
    const png = readFileSync(`${build}/preview/${preview}.body`);
    assert.equal(png.toString("ascii", 1, 4), "PNG");
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
    const schemaOf = (type) => schema.find((item) => item["@type"] === type);
    if (path === "/") assert.equal(schemaOf("LocalBusiness").url, url);
    else
      assert.equal(schemaOf("BreadcrumbList").itemListElement.at(-1).item, url);
    if (posts.includes(path)) {
      assert.equal(meta("og:type"), "article");
      assert.equal(schemaOf("BlogPosting").mainEntityOfPage, url);
      assert.equal(schemaOf("BlogPosting").image, image);
    }
  }
});

test("Внутренние ссылки, якоря и рекомендации из MDX", () => {
  const inbound = new Set();
  for (const [path, { links }] of pages) {
    for (const { url } of links) {
      if (url.origin !== origin) continue;
      const target = pages.get(url.pathname);
      assert.ok(target, `${path} → ${url}`);
      if (url.hash)
        assert.ok(
          target.ids.has(decodeURIComponent(url.hash.slice(1))),
          `${path} → ${url}`,
        );
      if (posts.includes(path) && url.pathname !== path)
        inbound.add(url.pathname);
    }
    if (!posts.includes(path)) continue;
    const { data } = matter(readFileSync(`content${path}.mdx`, "utf8"));
    const related = links
      .filter((link) => link.related)
      .map(({ url }) => url.href);
    assert.deepEqual(
      related,
      (data.related ?? []).map((slug) => `${origin}/blog/${slug}`),
      path,
    );
  }
  for (const path of posts) {
    assert.ok(
      pages.get("/blog").links.some(({ url }) => url.href === origin + path),
      path,
    );
    assert.ok(inbound.has(path), `Нет ссылок из других статей на ${path}`);
  }
});

test("Изображения загружаются лениво и используют общий WebP", () => {
  const placeholder = readFileSync("public/placeholder.webp");
  assert.equal(placeholder.toString("ascii", 8, 12), "WEBP");
  assert.ok(pages.get("/").tags("img").length);
  for (const [path, { tags }] of pages) {
    for (const { attrs } of tags("img")) {
      assert.equal(attrs.loading, "lazy", path);
      assert.ok(attrs.alt?.trim(), path);
      assert.ok(attrs.class.split(" ").includes("lazy-image"), path);
    }
  }
});

test("Фотографии всех категорий портфолио имеют файлы, подписи и alt", async () => {
  // Сопоставление по точному имени выявит неверный регистр пути и на Windows.
  const files = new Set(
    readdirSync("public", { recursive: true }).map(
      (name) => "/" + name.replaceAll("\\", "/"),
    ),
  );
  const sources = new Set();
  for (const { label, items } of portfolio) {
    assert.ok(items.length, `Пустая категория «${label}»`);
    for (const photo of items) {
      const { src, alt } = photo;
      assert.ok(files.has(src), `Нет файла public${src} (${label})`);
      assert.ok(!sources.has(src), `Повтор фотографии ${src}`);
      sources.add(src);
      assert.ok(alt?.trim(), `Нет alt у ${src}`);
      assert.ok(photo.label?.trim(), `Нет подписи у ${src}`);
      await sharp(`public${src}`).resize(1, 1).toBuffer();
    }
  }
});

test("Вкладки портфолио связаны с панелями, в HTML есть фото первой категории", () => {
  const { tags } = pages.get("/");
  const tabs = tags("button").filter(({ attrs }) => attrs.role === "tab");
  const panels = tags("div").filter(({ attrs }) => attrs.role === "tabpanel");
  assert.equal(tabs.length, portfolio.length);
  assert.equal(panels.length, tabs.length);
  assert.equal(new Set(portfolio.map((tab) => tab.id)).size, portfolio.length);
  for (const [index, category] of portfolio.entries()) {
    const { attrs: tab, text } = tabs[index];
    const panel = panels[index].attrs;
    const active = index === 0;
    assert.equal(text, category.label);
    assert.ok(tab.id && panel.id, category.label);
    assert.equal(tab["aria-controls"], panel.id);
    assert.equal(panel["aria-labelledby"], tab.id);
    assert.equal(tab["aria-selected"], String(active));
    assert.equal(tab.tabindex, active ? "0" : "-1");
    assert.equal(Object.hasOwn(panel, "hidden"), !active);
    const images = tags("img")
      .filter((img) => img.panel === panel.id)
      .map(({ attrs }) => {
        const url = new URL(attrs.src, origin);
        return {
          src:
            url.pathname === "/_next/image"
              ? url.searchParams.get("url")
              : url.pathname,
          alt: attrs.alt,
        };
      });
    const expected = active
      ? category.items.map(({ src, alt }) => ({ src, alt }))
      : [];
    assert.deepEqual(images, expected, category.label);
  }
});

test("На главной, в блоге и в статьях доступны сообщения ВК и Telegram", () => {
  for (const [path, { links }] of pages) {
    assert.ok(
      links.some(({ url }) => url.href === "https://vk.me/kopibara24"),
      path,
    );
    assert.ok(
      links.some(({ url }) => url.hostname === "t.me"),
      path,
    );
  }
});
