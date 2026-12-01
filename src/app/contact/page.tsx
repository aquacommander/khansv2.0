import type { Metadata } from "next";
import { site, socials } from "@/content/site";
import { PageHeader } from "@/components/layout/page-header";
import { ContactForm } from "@/components/forms/contact-form";
import { Reveal } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Tell us what you're building. We read every inquiry and reply within one business day.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Start a project"
        index="Contact"
        titleLines={["Tell us what", "you're building."]}
        lead="Describe what you're building, what you've tried, and what's blocking you. We reply within one business day."
      />

      <div className="shell pb-24 md:pb-32">
        <div className="page-grid gap-y-16">
          {/* Contact info */}
          <div className="col-span-12 lg:col-span-4">
            <div className="border-t border-line pt-10 space-y-10">
              <div>
                <div className="label-system mb-3">Email</div>
                <a href={`mailto:${site.email}`} className="text-lg font-medium link-underline">
                  {site.email}
                </a>
              </div>
              {site.landline && (
                <div>
                  <div className="label-system mb-3">Office</div>
                  <a href={`tel:${site.landline.replace(/[^+\d]/g, "")}`} className="text-lg font-medium link-underline">
                    {site.landline}
                  </a>
                </div>
              )}
              <div>
                <div className="label-system mb-3">{site.landline ? "Mobile" : "Phone"}</div>
                <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="text-lg font-medium link-underline">
                  {site.phone}
                </a>
              </div>
              <div>
                <div className="label-system mb-3">WhatsApp</div>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="text-lg font-medium link-underline">
                  Message us on WhatsApp
                </a>
              </div>
              <div>
                <div className="label-system mb-3">Find us on</div>
                <div className="flex flex-wrap gap-3">
                  {socials
                    .filter((s) => s.key !== "whatsapp")
                    .map((s) => (
                      <a key={s.key} href={s.href} target="_blank" rel="noopener noreferrer" className="text-lg font-medium link-underline">
                        {s.label}
                      </a>
                    ))}
                </div>
              </div>
              <div>
                <div className="label-system mb-3">Availability</div>
                <p className="text-lg font-medium flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--status)" }} />
                  {site.availability}
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="col-span-12 lg:col-start-6 lg:col-span-7">
            <div className="border-t border-line pt-10">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>

      {/* Location */}
      <section className="bg-surface">
        <div className="shell py-24 md:py-32">
          <Reveal>
            <Eyebrow label="Where we are" index="Location" />
          </Reveal>
          <div className="page-grid mt-10 items-end">
            <div className="col-span-12 lg:col-span-7">
              <h2 className="heading-section">
                From {site.location.city}, <span className="italic-accent" style={{ fontWeight: 400 }}>to the world.</span>
              </h2>
            </div>
            <div className="col-span-12 lg:col-start-9 lg:col-span-4 mt-8 lg:mt-0 space-y-6">
              <div>
                <div className="label-system mb-2">Based in</div>
                <p className="body-large text-[1rem] text-ink">
                  {site.location.city}, {site.location.region}
                </p>
              </div>
              <div>
                <div className="label-system mb-2">Time zone</div>
                <p className="body-large text-[1rem] text-ink">Pakistan Standard Time (UTC+5)</p>
              </div>
              <div>
                <div className="label-system mb-2">Clients</div>
                <p className="body-large text-[1rem] text-ink">Worldwide, working remotely</p>
              </div>
              {site.mapsUrl && (
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex label-system text-ink link-underline"
                >
                  Find us on Google Maps →
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
