import { parse } from "yaml";
import { unified } from "unified";
import markdown from "remark-parse";
import { toString } from "mdast-util-to-string";

const files = import.meta.glob("../content/blog/**/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;
export const posts = Object.entries(files)
  .flatMap(([path, raw]) => {
    const match = raw
      .replace(/\r\n/g, "\n")
      .match(/^---\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
    if (!match) return [];
    try {
      const {
        title,
        date,
        category,
        tags = [],
        description = "",
        cover = "",
        draft = false,
      } = parse(match[1]);
      if (
        draft ||
        ![title, date, category].every(
          (x) => typeof x === "string" && x.trim(),
        ) ||
        !Array.isArray(tags) ||
        !tags.every((t) => typeof t === "string") ||
        typeof description !== "string" ||
        typeof cover !== "string"
      )
        return [];
      const body = match[2];
      const headings = unified()
        .use(markdown)
        .parse(body)
        .children.filter((n) => n.type === "heading" && n.depth === 2)
        .map((n) => toString(n));
      const id = encodeURIComponent(path.slice("../content/blog/".length, -3));
      return [
        {
          id,
          title: String(title),
          date: String(date),
          category: String(category),
          tags: tags as string[],
          description,
          cover,
          body,
          headings,
        },
      ];
    } catch (error) {
      console.warn(path, error);
      return [];
    }
  })
  .sort((a, b) => b.date.localeCompare(a.date));
export type Post = (typeof posts)[number];
