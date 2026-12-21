import { useState, lazy, Suspense } from "react";
import { posts, type Post } from "./posts";
import "./blog.css";
const Article = lazy(() => import("./Article"));
export function Rows({ items }: { items: Post[] }) {
  return (
    <>
      {items.map((p) => (
        <a className="note" key={p.id} href={"#blog/" + p.id}>
          <div>
            <small>
              {p.category}　·　{p.date}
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
export function Blog({ route }: { route: string }) {
  const [q, search] = useState(""),
    [cat, filter] = useState(""),
    [tag, setTag] = useState("");
  const post = posts.find((p) => p.id === route.slice(6));
  if (route !== "#blog")
    return post ? (
      <Suspense fallback={<p>Loading…</p>}>
        <Article post={post} />
      </Suspense>
    ) : (
      <a href="#blog">Article not found. Browse all notes</a>
    );
  const results = posts.filter(
    (p) =>
      (!cat || cat === p.category) &&
      (!tag || p.tags.includes(tag)) &&
      [p.title, p.description, p.category, ...p.tags, p.body]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  return (
    <div className="journal">
      <small>JESSICA ZHU / BLOG</small>
      <h1>
        Engineering <em>notes</em>
      </h1>
      <div className="filters">
        <input
          type="search"
          aria-label="Search notes"
          placeholder="Search articles…"
          value={q}
          onChange={(e) => search(e.target.value)}
        />
        <select
          aria-label="Category"
          value={cat}
          onChange={(e) => filter(e.target.value)}
        >
          <option value="">All categories</option>
          {[...new Set(posts.map((p) => p.category))].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select
          aria-label="Tag"
          value={tag}
          onChange={(e) => setTag(e.target.value)}
        >
          <option value="">All tags</option>
          {[...new Set(posts.flatMap((p) => p.tags))].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div role="status">
        {results.length} {results.length === 1 ? "article" : "articles"}　
        {(cat || tag || q) && (
          <button
            onClick={() => {
              search("");
              filter("");
              setTag("");
            }}
          >
            Clear filters
          </button>
        )}
      </div>
      <Rows items={results} />
    </div>
  );
}
