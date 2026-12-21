import { useState, lazy, Suspense } from "react";
import { byLanguage, categoryName, type Post } from "./posts";
import "./blog.css";
const Article = lazy(() => import("./Article"));
export function Rows({ items, zh }: { zh: boolean; items: Post[] }) {
  return (
    <>
      {items.map((p) => (
        <a className="note" key={p.id} href={"#blog/" + p.id}>
          <div>
            <small>
              {categoryName(p.category, zh)}{" "}
              {!p.other &&
                (zh
                  ? p.language === "en"
                    ? "· 仅英文"
                    : "· 仅中文"
                  : p.language === "en"
                    ? "· English only"
                    : "· Chinese only")}
              　·　{p.date}
            </small>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <div className="tags">
              {p.tags.map((t) => (
                <span key={t}>#{t}</span>
              ))}
            </div>
          </div>
          {p.cover && <img alt="" src={p.cover} />}
        </a>
      ))}
    </>
  );
}
export function Blog({ route, zh }: { zh: boolean; route: string }) {
  const posts = byLanguage[zh ? "zh" : "en"];
  const [q, search] = useState(""),
    [cat, filter] = useState(""),
    [tag, setTag] = useState("");
  const post = posts.find((p) => p.id === route.slice(6));
  if (route !== "#blog")
    return post ? (
      <Suspense fallback={<p>{zh ? "加载中…" : "Loading…"}</p>}>
        <Article key={post.id} zh={zh} post={post} />
      </Suspense>
    ) : (
      <a href="#blog">
        {zh
          ? "找不到文章，查看全部笔记"
          : "Article not found. Browse all notes"}
      </a>
    );
  const results = posts.filter(
    (p) =>
      (!cat || cat === p.category) &&
      (!tag || p.tags.includes(tag)) &&
      [
        p.other?.title,
        p.other?.description,
        p.other?.body,
        categoryName(p.category, true),
        p.title,
        p.description,
        p.category,
        ...p.tags,
        p.body,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  return (
    <div className="journal">
      <small>JESSICA ZHU / {zh ? "博客" : "BLOG"}</small>
      <h1>
        {zh ? (
          "技术笔记"
        ) : (
          <>
            Engineering <em>notes</em>
          </>
        )}
      </h1>
      <div className="filters">
        <input
          type="search"
          aria-label={zh ? "搜索笔记" : "Search notes"}
          placeholder={zh ? "搜索中英文文章…" : "Search articles…"}
          value={q}
          onChange={(e) => search(e.target.value)}
        />
        <select
          aria-label={zh ? "分类" : "Category"}
          value={cat}
          onChange={(e) => filter(e.target.value)}
        >
          <option value="">{zh ? "全部分类" : "All categories"}</option>
          {[...new Set(posts.map((p) => p.category))].map((c) => (
            <option key={c} value={c}>
              {categoryName(c, zh)}
            </option>
          ))}
        </select>
        <select
          aria-label={zh ? "标签" : "Tag"}
          value={tag}
          onChange={(e) => setTag(e.target.value)}
        >
          <option value="">{zh ? "全部标签" : "All tags"}</option>
          {[...new Set(posts.flatMap((p) => p.tags))].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div role="status">
        {results.length}{" "}
        {zh ? "篇文章" : results.length === 1 ? "article" : "articles"}　
        {(cat || tag || q) && (
          <button
            onClick={() => {
              search("");
              filter("");
              setTag("");
            }}
          >
            {zh ? "清空筛选" : "Clear filters"}
          </button>
        )}
      </div>
      <Rows zh={zh} items={results} />
    </div>
  );
}
