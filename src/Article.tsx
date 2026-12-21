import { useState } from "react";
import { categoryName, type Version } from "./posts";
import Markdown from "react-markdown";
import gfm from "remark-gfm";
import math from "remark-math";
import katex from "rehype-katex";
import highlight from "rehype-highlight";
import "katex/dist/katex.min.css";
import "highlight.js/styles/github-dark.css";
import type { Post } from "./posts";

function Text({ p }: { p: Version }) {
  return (
    <article lang={p.language}>
      <h1>{p.title}</h1>
      <Markdown
        remarkPlugins={[gfm, math]}
        rehypePlugins={[katex, highlight]}
        components={{
          img: ({ src, alt }) => <img src={src} alt={alt} loading="lazy" />,
          table: ({ children }) => (
            <div className="overflow-auto">
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {p.body}
      </Markdown>
    </article>
  );
}
export default function Article({ post: p, zh }: { post: Post; zh: boolean }) {
  const [dual, toggle] = useState(false);
  const paired = dual && p.other;
  return (
    <div className="journal">
      <a className="underline" href="#blog">
        {zh ? "全部笔记" : "All notes"}
      </a>
      {p.other ? (
        <button
          className="pair"
          aria-pressed={dual}
          onClick={() => toggle(!dual)}
        >
          {dual
            ? zh
              ? "单语阅读"
              : "Single language"
            : zh
              ? "双语对照"
              : "Bilingual view"}
        </button>
      ) : (
        <span>
          {" "}
          ·{" "}
          {zh
            ? p.language === "en"
              ? "仅英文"
              : "仅中文"
            : p.language === "en"
              ? "English only"
              : "Chinese only"}
        </span>
      )}
      <p>
        {categoryName(p.category, zh)} · {p.date} ·{" "}
        {p.tags.map((t) => "#" + t).join(" ")}
      </p>
      <div className={paired ? "reading parallel" : "reading"}>
        <Text p={p} />
        {paired && <Text p={paired} />}

        {p.headings.length > 0 && (
          <aside>
            <small>{zh ? "文章目录" : "ON THIS PAGE"}</small>
            {p.headings.map((h, i) => (
              <button
                key={i}
                onClick={() =>
                  document.querySelectorAll("article > h2")[i]?.scrollIntoView()
                }
              >
                {h}
              </button>
            ))}
          </aside>
        )}
      </div>
    </div>
  );
}
