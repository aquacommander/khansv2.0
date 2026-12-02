import type { Metadata } from "next";
import { getPosts } from "@/lib/blog";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectCTA } from "@/components/sections/project-cta";
import { CategoryChips, PostList } from "@/components/blog/post-list";

export const metadata: Metadata = {
  title: "Tech Blog",
  description:
    "Practical articles on AI, web development, cloud, automation, and security, written by the engineers at The RightNow Tech.",
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/feed.xml" } },
};

export default function BlogPage() {
  return (
    <>
      <PageHeader
        eyebrow="Tech Blog"
        index="Articles"
        titleLines={["Notes from", "the workbench."]}
        lead="Practical writing on AI, web development, cloud, and automation: what works, what doesn't, and how to build it."
      />
      <div className="shell pb-24 md:pb-32 space-y-10">
        <CategoryChips />
        <PostList posts={getPosts()} />
      </div>
      <ProjectCTA />
    </>
  );
}
