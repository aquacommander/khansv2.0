import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { activeCategories, categorySlug, getPosts } from "@/lib/blog";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectCTA } from "@/components/sections/project-cta";
import { CategoryChips, PostList } from "@/components/blog/post-list";

function findCategory(slug: string) {
  return activeCategories().find((c) => categorySlug(c) === slug);
}

export const dynamicParams = false;

export function generateStaticParams() {
  return activeCategories().map((c) => ({ category: categorySlug(c) }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const c = findCategory((await params).category);
  if (!c) return {};
  return {
    title: `${c} articles`,
    description: `Articles on ${c} from The RightNow Tech blog.`,
    alternates: { canonical: `/blog/category/${categorySlug(c)}` },
  };
}

export default async function BlogCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const c = findCategory((await params).category);
  if (!c) notFound();
  return (
    <>
      <PageHeader
        eyebrow="Tech Blog"
        index={c}
        titleLines={[c]}
        lead={`Everything we've written about ${c}.`}
        crumbs={[{ label: "Blog", href: "/blog" }, { label: c }]}
      />
      <div className="shell pb-24 md:pb-32 space-y-10">
        <CategoryChips active={c} />
        <PostList posts={getPosts().filter((p) => p.category === c)} />
      </div>
      <ProjectCTA />
    </>
  );
}
