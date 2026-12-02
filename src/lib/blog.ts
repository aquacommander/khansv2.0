import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { Marked } from "marked";

/**
 * Tech blog. Each post is one Markdown file in /content/blog:
 *
 *   ---
 *   title: What is RAG?
 *   excerpt: One or two sentences for cards, search results and social shares.
 *   date: 2026-12-01
 *   category: AI
 *   tags: RAG, Chatbots, LLM
 *   author: The RightNow Tech team     (optional)
 *   draft: true                        (optional, hides the post)
 *   ---
 *
 *   Markdown body…
 *
 * The file name (without .md) becomes the URL: /blog/<file-name>.
 */

const DIR = join(process.cwd(), "content/blog");
const WORDS_PER_MINUTE = 220;

export const BLOG_CATEGORIES = ["AI", "Web Development", "Cloud & DevOps", "Automation", "Security", "Data"] as const;

export interface PostHeading {
  id: string;
  text: string;
}

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  tags: string[];
  author: string;
  readTime: string;
  html: string;
  headings: PostHeading[];
}

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z#0-9]+;/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function parseFrontmatter(raw: string, file: string) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new Error(`[blog] ${file} is missing its --- frontmatter --- block`);
  const data: Record<string, string> = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i === -1 || !line.trim()) continue;
    data[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
  }
  for (const key of ["title", "excerpt", "date", "category"]) {
    if (!data[key]) throw new Error(`[blog] ${file} is missing "${key}" in its frontmatter`);
  }
  return { data, body: m[2] };
}

function render(markdown: string) {
  const headings: PostHeading[] = [];
  const marked = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        const id = slugify(text);
        if (depth === 2) headings.push({ id, text: text.replace(/<[^>]+>/g, "") });
        return `<h${depth} id="${id}">${text}</h${depth}>\n`;
      },
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const external = /^https?:\/\//.test(href) && !href.includes("therightnowtech.com");
        const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : "";
        const t = title ? ` title="${title}"` : "";
        return `<a href="${href}"${t}${attrs}>${text}</a>`;
      },
    },
  });
  const html = marked.parse(markdown, { async: false }) as string;
  return { html, headings };
}

let cache: Post[] | null = null;

/** All published posts, newest first. */
export function getPosts(): Post[] {
  if (cache) return cache;
  let files: string[] = [];
  try {
    files = readdirSync(DIR).filter((f) => f.endsWith(".md"));
  } catch {
    files = [];
  }
  const posts = files
    .map((file) => {
      const { data, body } = parseFrontmatter(readFileSync(join(DIR, file), "utf8"), file);
      if (data.draft === "true") return null;
      const { html, headings } = render(body);
      const words = body.split(/\s+/).filter(Boolean).length;
      return {
        slug: file.replace(/\.md$/, ""),
        title: data.title,
        excerpt: data.excerpt,
        date: data.date,
        category: data.category,
        tags: (data.tags ?? "").split(",").map((t) => t.trim()).filter(Boolean),
        author: data.author || "The RightNow Tech team",
        readTime: `${Math.max(1, Math.round(words / WORDS_PER_MINUTE))} min`,
        html,
        headings,
      } satisfies Post;
    })
    .filter((p): p is Post => p !== null)
    .sort((a, b) => b.date.localeCompare(a.date));
  cache = posts;
  return posts;
}

export function getPost(slug: string) {
  return getPosts().find((p) => p.slug === slug);
}

export function categorySlug(category: string) {
  return slugify(category.replace(/&/g, "and"));
}

/** Categories that have at least one post, in the configured order. */
export function activeCategories() {
  const used = new Set(getPosts().map((p) => p.category));
  return [...BLOG_CATEGORIES.filter((c) => used.has(c)), ...[...used].filter((c) => !(BLOG_CATEGORIES as readonly string[]).includes(c))];
}

export function formatPostDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}
