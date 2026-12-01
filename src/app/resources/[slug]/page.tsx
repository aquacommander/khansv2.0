import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getResource, resources } from "@/content/resources";
import { site } from "@/content/site";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectCTA } from "@/components/sections/project-cta";
import { Arrow, ButtonLink } from "@/components/ui/primitives";

export function generateStaticParams() {
  return resources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const r = getResource((await params).slug);
  if (!r) return {};
  return {
    title: r.title,
    description: r.excerpt,
    alternates: { canonical: `/resources/${r.slug}` },
    openGraph: { type: "article", title: r.title, description: r.excerpt, publishedTime: r.date },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export default async function ResourcePage({ params }: { params: Promise<{ slug: string }> }) {
  const r = getResource((await params).slug);
  if (!r) notFound();
  const more = resources.filter((x) => x.slug !== r.slug).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: r.title,
            description: r.excerpt,
            datePublished: r.date,
            author: { "@type": "Organization", name: site.legalName, url: site.url },
            publisher: {
              "@type": "Organization",
              name: site.legalName,
              logo: { "@type": "ImageObject", url: `${site.url}/media/brand/logo.png` },
            },
            mainEntityOfPage: `${site.url}/resources/${r.slug}`,
          }),
        }}
      />

      <PageHeader
        eyebrow={`${r.category} · ${r.readTime} read`}
        index={formatDate(r.date)}
        titleLines={[r.title]}
        lead={r.excerpt}
        crumbs={[{ label: "Resources", href: "/resources" }, { label: r.title }]}
      />

      <article className="shell pb-24 md:pb-32">
        <div className="page-grid">
          <div className="col-span-12 lg:col-start-3 lg:col-span-8 border-t border-line pt-12 space-y-12">
            {r.body.map((section, i) => (
              <section key={i}>
                {section.heading && (
                  <h2 className="text-xl md:text-2xl font-semibold tracking-[-0.03em] mb-5">{section.heading}</h2>
                )}
                <div className="space-y-5">
                  {section.paragraphs?.map((p) => (
                    <p key={p} className="body-large text-[1.05rem] text-ink">
                      {p}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="space-y-3">
                      {section.bullets.map((b) => (
                        <li key={b} className="flex gap-4 body-large text-[1.02rem] text-ink">
                          <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--accent)" }} />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}

            <div className="border-t border-line pt-10 flex flex-wrap items-center gap-4">
              <ButtonLink href="/start" variant="accent">
                Talk to us about this
              </ButtonLink>
              <ButtonLink href="/resources">All resources</ButtonLink>
            </div>
          </div>
        </div>

        {more.length > 0 && (
          <div className="mt-24">
            <div className="label-system mb-6">Keep reading</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line border border-line">
              {more.map((m) => (
                <Link
                  key={m.slug}
                  href={`/resources/${m.slug}`}
                  className="group flex flex-col justify-between bg-canvas p-8 min-h-[220px] transition-colors duration-500 hover:bg-surface"
                >
                  <span className="label-system">
                    {m.category} · {m.readTime}
                  </span>
                  <span className="mt-8">
                    <span className="block text-lg font-semibold tracking-[-0.02em] mb-2">{m.title}</span>
                    <span className="inline-flex items-center gap-2 label-system text-ink">
                      Read
                      <Arrow className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>

      <ProjectCTA />
    </>
  );
}
