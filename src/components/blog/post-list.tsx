import Link from "next/link";
import type { Post } from "@/lib/blog";
import { activeCategories, categorySlug, formatPostDate } from "@/lib/blog";
import { Arrow } from "@/components/ui/primitives";

/** Category filter chips. `active` is the current category name, or undefined for "All". */
export function CategoryChips({ active }: { active?: string }) {
  const chip = "label-system border rounded-full px-4 py-2 inline-block transition-colors";
  return (
    <nav aria-label="Blog categories" className="flex flex-wrap gap-2">
      <Link
        href="/blog"
        className={`${chip} ${!active ? "bg-ink text-canvas border-ink" : "border-line hover:border-ink"}`}
      >
        All
      </Link>
      {activeCategories().map((c) => (
        <Link
          key={c}
          href={`/blog/category/${categorySlug(c)}`}
          className={`${chip} ${active === c ? "bg-ink text-canvas border-ink" : "border-line hover:border-ink"}`}
        >
          {c}
        </Link>
      ))}
    </nav>
  );
}

export function PostList({ posts }: { posts: Post[] }) {
  if (!posts.length) {
    return <p className="body-large">No articles here yet. Check back soon.</p>;
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line">
      {posts.map((p) => (
        <Link
          key={p.slug}
          href={`/blog/${p.slug}`}
          className="group flex flex-col justify-between bg-canvas p-8 min-h-[300px] transition-colors duration-500 hover:bg-surface"
        >
          <div className="flex items-center justify-between label-system">
            <span style={{ color: "var(--accent)" }}>{p.category}</span>
            <span>{p.readTime}</span>
          </div>
          <div className="mt-10">
            <h2 className="text-xl md:text-2xl font-semibold tracking-[-0.03em] mb-3">{p.title}</h2>
            <p className="body-large text-[0.95rem]">{p.excerpt}</p>
            <div className="mt-6 flex items-center justify-between label-system">
              <span>{formatPostDate(p.date)}</span>
              <span className="inline-flex items-center gap-2 text-ink">
                Read
                <Arrow className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
