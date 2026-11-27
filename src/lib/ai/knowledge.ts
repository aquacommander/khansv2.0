import type Anthropic from "@anthropic-ai/sdk";
import { site } from "@/content/site";
import { serviceCategories } from "@/content/services";
import { solutions } from "@/content/solutions";
import { buildLoop } from "@/content/process";
import { companyPages } from "@/content/company";
import { industries } from "@/content/industries";
import { demos } from "@/content/demos";
import { foundingProgram, projects } from "@/content/work";

/**
 * The "Ask RightNow" knowledge base: the site's own content, turned into
 * plain-text documents Claude answers from (with citations).
 *
 * Case studies come from content/work.ts. While it is empty, the assistant
 * learns the Founding Client Program instead, so "who have you worked with?"
 * gets an honest answer.
 */
interface KnowledgeDoc {
  title: string;
  text: string;
}

function buildDocs(): KnowledgeDoc[] {
  const docs: KnowledgeDoc[] = [];

  docs.push({
    title: `About ${site.name}`,
    text: [
      `${site.name}: ${site.tagline}`,
      site.description,
      `Contact: ${site.email}. Availability: ${site.availability}.`,
      `New projects start at ${site.url}/start, a short qualifier that recommends an engagement.`,
      ...companyPages.flatMap((p) => [`${p.title}: ${p.lead}`, ...p.body]),
    ].join("\n\n"),
  });

  for (const cat of serviceCategories) {
    docs.push({
      title: `Services: ${cat.title}`,
      text: [
        `${cat.title} (${cat.positioning})`,
        cat.description,
        ...cat.services.map((s) => `- ${s.title}: ${s.description}`),
      ].join("\n"),
    });
  }

  docs.push({
    title: "Engagements (sprints, starters, assessments)",
    text: solutions
      .map((s) =>
        [
          `${s.title} — ${s.type}, ${s.duration}${s.priceLabel ? `, ${s.priceLabel}` : ""}.`,
          `Outcome: ${s.outcome}`,
          s.description,
          `Deliverables: ${s.deliverables.join("; ")}.`,
          `Ideal for: ${s.idealFor.join(", ")}.`,
        ].join("\n"),
      )
      .join("\n\n"),
  });

  docs.push({
    title: "How we work (the BuildLoop)",
    text: buildLoop
      .map((s) => `${s.index}. ${s.title}: ${s.activity} Artifact: ${s.artifact}.`)
      .join("\n"),
  });

  docs.push({
    title: "Industries",
    text: industries
      .map((i) => `${i.title}: ${i.description} Typical needs: ${i.needs.join(", ")}.`)
      .join("\n"),
  });

  docs.push({
    title: "Clients and case studies",
    text:
      projects.length > 0
        ? projects
            .map((p) => `${p.title} (${p.classification}, ${p.industry}, ${p.year}): ${p.summary}`)
            .join("\n")
        : [
            `${site.name} is a new agency and has no published case studies yet. We don't name clients or quote results we can't back up.`,
            foundingProgram.intro,
            `Founding Client Program (${foundingProgram.spots} spots). What founding clients get: ${foundingProgram.perks
              .map((x) => `${x.title}: ${x.body}`)
              .join(" ")}`,
            `What we ask in return: ${foundingProgram.ask.join(" ")}`,
            `To apply, start at ${site.url}/start. Until then, the live Demo Lab demos show what we build.`,
          ].join("\n\n"),
  });

  docs.push({
    title: "Demo Lab",
    text: demos.map((d) => `${d.name}: ${d.headline} ${d.intro}`).join("\n"),
  });

  return docs;
}

const DOCS = buildDocs();

/** Document blocks with citations on. The last one carries the cache breakpoint. */
export function knowledgeBlocks(): Anthropic.Beta.BetaContentBlockParam[] {
  return DOCS.map((d, i) => ({
    type: "document" as const,
    source: { type: "text" as const, media_type: "text/plain" as const, data: d.text },
    title: d.title,
    citations: { enabled: true },
    ...(i === DOCS.length - 1 ? { cache_control: { type: "ephemeral" as const } } : {}),
  }));
}

export const KNOWLEDGE_SYSTEM = `You are the website assistant for ${site.name}, an AI agency. Visitors are prospective clients.

Answer only from the provided documents about ${site.name}. If the documents don't cover something (exact prices, client names, timelines for a specific project), say so plainly and suggest starting a conversation at /start or emailing ${site.email}. Never invent clients, results, or numbers.

Keep answers short: two to five sentences, or a short list. Plain language, no hype. When a visitor describes a problem, point them to the most relevant service or engagement.`;

export const DOCUMENT_SYSTEM = `You are a document assistant demo built by ${site.name}. The visitor has pasted a document (for example a contract, invoice, or form).

Answer only from that document. When asked to extract fields, return a short list of field: value pairs. If a value is missing or ambiguous, write "not found" or "unclear — needs review" instead of guessing. Keep answers concise.

This is a public demo: don't give legal, financial, or medical advice; describe what the document says.`;
