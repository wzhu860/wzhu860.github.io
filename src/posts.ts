import { parse } from "yaml";
import { unified } from "unified";
import markdown from "remark-parse";
import { toString } from "mdast-util-to-string";

const files = import.meta.glob("../content/blog/**/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;
const versions = Object.entries(files)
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
        lang,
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
      const slug = path.slice("../content/blog/".length, -3);
      const suffix = slug.match(/\/(zh|en)$/);
      const id = encodeURIComponent(slug.replace(/\/(zh|en)$/, ""));
      const language: Lang =
        (suffix?.[1] ?? lang ?? (/[一-龥]/.test(title) ? "zh" : "en")) === "zh"
          ? "zh"
          : "en";
      return [
        {
          id,
          language,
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

export type Lang = "zh" | "en";
export type Version = (typeof versions)[number];
export function group(items: Version[], lang: Lang) {
  const groups = new Map<string, Version[]>();
  for (const item of items)
    groups.set(item.id, [...(groups.get(item.id) ?? []), item]);
  return Array.from(groups.values(), (pair) => {
    const primary = pair.find((p) => p.language === lang) ?? pair[0];
    return {
      ...primary,
      other: pair.find((p) => p.language !== primary.language),
    };
  });
}
export const byLanguage = {
  en: group(versions, "en"),
  zh: group(versions, "zh"),
};
export type Post = (typeof byLanguage.en)[number];
export function categoryName(c: string, zh: boolean) {
  const labels: Record<string, string> = {
    "Applied AI": "应用人工智能",
    Database: "数据库",
    Algorithms: "算法",
    Frontend: "前端",
    Backend: "后端",
    AI: "人工智能",
    "Software Engineering": "软件工程",
    "Computer Science": "计算机科学",
    "Project Journal": "项目日志",
  };
  return zh && Object.hasOwn(labels, c) ? labels[c] : c;
}
