import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categorySlug, formatPostDate, getPost, getPosts } from "@/lib/blog";
import { site } from "@/content/site";
import { PageHeader } from "@/components/layout/page-header";
import { ButtonLink } from "@/components/ui/primitives";
import { PostList } from "@/components/blog/post-list";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    keywords: p.tags,
    authors: [{ name: p.author }],
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: {
      type: "article",
      title: p.title,
      description: p.excerpt,
      publishedTime: p.date,
      authors: [p.author],
      tags: p.tags,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  if (!p) notFound();

  const url = `${site.url}/blog/${p.slug}`;
  const all = getPosts().filter((x) => x.slug !== p.slug);
  const related = [...all.filter((x) => x.category === p.category), ...all.filter((x) => x.category !== p.category)].slice(0, 3);
  const share = [
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { label: "X", href: `https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(p.title)}` },
    { label: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${p.title} ${url}`)}` },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: p.title,
            description: p.excerpt,
            datePublished: p.date,
            keywords: p.tags.join(", "),
            articleSection: p.category,
            author: { "@type": p.author.includes("team") ? "Organization" : "Person", name: p.author },
            publisher: {
              "@type": "Organization",
              name: site.legalName,
              logo: { "@type": "ImageObject", url: `${site.url}/media/brand/logo.png` },
            },
            mainEntityOfPage: url,
          }),
        }}
      />

      <PageHeader
        eyebrow={`${p.category} · ${p.readTime} read`}
        index={formatPostDate(p.date)}
        titleLines={[p.title]}
        lead={p.excerpt}
        crumbs={[
          { label: "Blog", href: "/blog" },
          { label: p.category, href: `/blog/category/${categorySlug(p.category)}` },
          { label: p.title },
        ]}
      />

      <article className="shell pb-24 md:pb-32">
        <div className="page-grid gap-y-12 border-t border-line pt-12">
          {/* Sidebar: author, contents, share */}
          <aside className="col-span-12 lg:col-span-3 order-2 lg:order-1">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] space-y-10">
              <div>
                <div className="label-system mb-2">Written by</div>
                <p className="font-semibold tracking-[-0.02em]">{p.author}</p>
              </div>
              {p.headings.length > 2 && (
                <nav aria-label="Contents" className="hidden lg:block">
                  <div className="label-system mb-3">Contents</div>
                  <ol className="space-y-2 text-[0.9rem]">
                    {p.headings.map((h) => (
                      <li key={h.id}>
                        <a href={`#${h.id}`} className="text-ink-muted hover:text-ink transition-colors">
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
              <div>
                <div className="label-system mb-3">Share</div>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {share.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline text-[0.95rem] font-medium">
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Body */}
          <div className="col-span-12 lg:col-start-4 lg:col-span-8 xl:col-span-7 order-1 lg:order-2">
            <div className="prose-post" dangerouslySetInnerHTML={{ __html: p.html }} />

            {p.tags.length > 0 && (
              <div className="mt-12 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="label-system border border-line rounded-full px-3 py-1.5">
                    {t}
                  </span>
                ))}
              </div>
            )}

            {/* Lead capture: the main way the blog pays for itself */}
            <div className="mt-14 rounded-2xl bg-inverse text-inverse-text p-8 md:p-10">
              <div className="label-system mb-3" style={{ color: "var(--accent)" }}>
                Need this built?
              </div>
              <p className="text-xl md:text-2xl font-semibold tracking-[-0.02em]" style={{ color: "var(--inverse-text)" }}>
                {site.legalName} designs and builds AI, web, and cloud systems that hold up in production.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <ButtonLink href="/start" variant="accent">
                  Start a project
                </ButtonLink>
                <ButtonLink href="/services#technology" variant="inverse">
                  Our technology services
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-24">
            <div className="flex items-center justify-between mb-6">
              <span className="label-system">Keep reading</span>
              <Link href="/blog" className="label-system text-ink link-underline">
                All articles
              </Link>
            </div>
            <PostList posts={related} />
          </div>
        )}
      </article>
    </>
  );
}
