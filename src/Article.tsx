import Markdown from "react-markdown";
import gfm from "remark-gfm";
import math from "remark-math";
import katex from "rehype-katex";
import highlight from "rehype-highlight";
import "katex/dist/katex.min.css";
import "highlight.js/styles/github-dark.css";
import type { Post } from "./posts";

export default function Article({ post: p }: { post: Post }) {
  return (
    <div className="journal">
      <a className="underline" href="#blog">
        All notes
      </a>
      <div className="reading">
        <article>
          <small>
            {p.category}　·　{p.date}
          </small>
          <h1>{p.title}</h1>
          <div className="tags">
            {p.tags.map((t) => (
              <span key={t}>#{t}</span>
            ))}
          </div>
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
        {p.headings.length > 0 && (
          <aside>
            <small>ON THIS PAGE</small>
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
