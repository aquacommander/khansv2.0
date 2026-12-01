import type { Art } from "./media";

/**
 * Case studies.
 *
 * Only add REAL client work here, with the client's written permission to name
 * them (or anonymise it: "A regional law firm"). Never publish results you
 * can't back up with numbers you measured.
 *
 * While this list is empty, the site shows the Founding Client Program and the
 * "proof you can check today" section instead (home page and /work).
 */
export interface Project {
  index: string; // "01", "02", …
  slug: string;
  title: string;
  industry: string;
  location: string;
  classification: string; // e.g. "Document AI"
  year: number;
  summary: string; // one sentence, with the measured outcome
  art?: Art; // picture: { variant, tone, src: "/media/work/<slug>.jpg" }
}

export const projects: Project[] = [
  // Example — copy, fill in, and uncomment once you have a real project:
  // {
  //   index: "01",
  //   slug: "client-intake-agent",
  //   title: "Client Intake Agent",
  //   industry: "Legal Services",
  //   location: "Austin, US",
  //   classification: "AI Agent",
  //   year: 2027,
  //   summary: "An intake agent that cut first-response time from 2 days to 10 minutes.",
  //   art: { variant: "strata", tone: "#6a7d7d", src: "/media/work/client-intake-agent.jpg" },
  // },
];

/* ------------------------------------------------------------------ */
/* Founding Client Program — shown until there are real case studies. */
/* ------------------------------------------------------------------ */

export const foundingProgram = {
  // TODO(brand): set how many founding clients you'll take on, and the offer.
  spots: 5,
  heading: ["Be one of our", "founding clients."],
  intro:
    "RightNow Tech is a new agency, so we won't show you borrowed logos or made-up numbers. Instead, we're taking on a small number of founding clients and earning our case studies with you — openly.",
  perks: [
    {
      title: "Founder-led delivery",
      body: "The founder scopes, builds, and reviews your project personally. No hand-offs to a junior team.",
    },
    {
      title: "Founding rate",
      // TODO(brand): name the discount if you want to (e.g. "20% off your first engagement").
      body: "A reduced rate on your first engagement, locked in for follow-on work over the next 12 months.",
    },
    {
      title: "Priority scheduling",
      body: "Founding clients go to the front of the queue, now and for later projects.",
    },
    {
      title: "Results you can verify",
      body: "We agree the success measure up front and report it honestly — whether it's good news or not.",
    },
  ],
  ask: [
    "Agree a clear, measurable goal with us before we start.",
    "A short feedback call after launch.",
    "If you're happy: a case study (you approve every word, and it can be anonymous).",
  ],
};

/** Things a visitor can check today, without taking our word for anything. */
export const proofPoints = [
  {
    title: "Try our AI, live",
    body: "Two Demo Lab systems run on real AI right now. Ask questions, paste a document, check the cited sources.",
    href: "/demo-lab/rag-knowledge-base",
    cta: "Open the live demos",
  },
  {
    title: "See exactly how we work",
    body: "Our seven-step BuildLoop is public, including what you receive at every step.",
    href: "/company/buildloop",
    cta: "Read the BuildLoop",
  },
  {
    title: "Start small, fixed scope",
    body: "Begin with a short, fixed-scope sprint, so you know the deliverable and the timeline before you commit to more.",
    href: "/solutions",
    cta: "See the sprints",
  },
] as const;
