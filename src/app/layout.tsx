import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "@/styles/globals.css";
import { site, socials } from "@/content/site";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  // Google Search Console: set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION in Vercel
  // to the code from the "HTML tag" method (or verify by DNS instead).
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          // Business details for Google (Search, Maps, knowledge panel).
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: site.legalName,
              url: site.url,
              logo: `${site.url}/media/brand/logo.png`,
              image: `${site.url}/media/brand/logo.png`,
              slogan: site.tagline,
              description: site.description,
              email: site.email,
              telephone: site.landline || site.phone,
              founder: { "@type": "Person", name: site.founder },
              address: {
                "@type": "PostalAddress",
                addressLocality: site.location.city,
                addressCountry: "PK",
              },
              areaServed: "Worldwide",
              sameAs: [...socials.map((s) => s.href), ...(site.mapsUrl ? [site.mapsUrl] : [])],
            }),
          }}
        />
        {/* TODO(brand): re-enable <IntroSplash /> once a RightNow Tech intro video exists at public/media/intro.mp4 */}
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
