import Link from "next/link";
import { foundingProgram, proofPoints } from "@/content/work";
import { Arrow, ButtonLink, Eyebrow } from "@/components/ui/primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";

const TONES = ["var(--accent)", "var(--accent-2)", "var(--accent-3)", "var(--accent-4)"];

/**
 * Honest stand-in for case studies while RightNow Tech is new: proof a visitor can
 * check today, plus the Founding Client Program.
 */
export function FoundingClients({ index = "Work / 05", headingAs = "h2" }: { index?: string; headingAs?: "h1" | "h2" }) {
  const p = foundingProgram;
  return (
    <section id="founding-clients" className="bg-surface scroll-mt-24">
      <div className="shell py-24 md:py-36">
        {/* Proof you can check today */}
        <Reveal variant="left">
          <Eyebrow label="Proof you can check today" index={index} tone="var(--accent-4)" />
        </Reveal>
        <div className="page-grid mt-8 items-end">
          <div className="col-span-12 lg:col-span-8">
            <SplitHeading as={headingAs} className="heading-section" lines={["Don't take our", "word for it."]} />
          </div>
          <div className="col-span-12 lg:col-span-4 mt-8 lg:mt-0">
            <Reveal variant="right">
              <p className="body-large">Everything below is live and public. Check it before you ever talk to us.</p>
            </Reveal>
          </div>
        </div>

        <RevealGroup className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
          {proofPoints.map((pt, i) => (
            <RevealItem key={pt.title} variant="up">
              <Link
                href={pt.href}
                className="accent-bar card-lift group flex flex-col h-full bg-canvas border border-line rounded-2xl p-7"
                style={{ ["--bar" as string]: TONES[i] }}
              >
                <span className="label-system font-semibold" style={{ color: TONES[i] }}>
                  0{i + 1}
                </span>
                <h3 className="mt-4 text-xl md:text-2xl font-semibold tracking-[-0.02em]">{pt.title}</h3>
                <p className="body-large text-[0.95rem] mt-3 flex-1">{pt.body}</p>
                <span className="mt-6 inline-flex items-center gap-2 label-system" style={{ color: TONES[i] }}>
                  {pt.cta} <Arrow />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Founding Client Program */}
        <div className="mt-20 md:mt-28 rounded-3xl bg-inverse text-inverse-text p-8 md:p-14">
          <div className="page-grid gap-y-10">
            <div className="col-span-12 lg:col-span-5">
              <div className="flex items-center gap-2 label-system" style={{ color: "var(--inverse-muted)" }}>
                <span className="h-1.5 w-1.5 rounded-full pulse-dot" style={{ background: "var(--accent)" }} />
                Founding Client Program · {p.spots} spots
              </div>
              <SplitHeading as="h3" className="heading-sub mt-6 text-[clamp(2rem,3.6vw,3.4rem)]" lines={p.heading} />
              <p className="body-large mt-6 text-[1.02rem]" style={{ color: "var(--inverse-muted)" }}>
                {p.intro}
              </p>
              <div className="mt-8">
                <ButtonLink href="/start" variant="accent-inverse">
                  Apply as a founding client
                </ButtonLink>
              </div>
            </div>

            <div className="col-span-12 lg:col-start-7 lg:col-span-6">
              <div className="label-system mb-4" style={{ color: "var(--inverse-muted)" }}>
                What you get
              </div>
              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-6">
                {p.perks.map((perk, i) => (
                  <Reveal key={perk.title} delay={i * 0.06}>
                    <div className="border-t pt-4" style={{ borderColor: "var(--inverse-line)" }}>
                      <div className="font-semibold tracking-[-0.01em] flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full" style={{ background: TONES[i % TONES.length] }} aria-hidden />
                        {perk.title}
                      </div>
                      <p className="mt-2 text-[0.92rem] leading-relaxed" style={{ color: "var(--inverse-muted)" }}>
                        {perk.body}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <div className="label-system mt-10 mb-4" style={{ color: "var(--inverse-muted)" }}>
                What we ask in return
              </div>
              <ol className="space-y-3">
                {p.ask.map((a, i) => (
                  <li key={a} className="flex gap-4 text-[0.95rem]">
                    <span className="font-mono text-[0.75rem] pt-0.5" style={{ color: "var(--accent)" }}>
                      0{i + 1}
                    </span>
                    <span>{a}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
