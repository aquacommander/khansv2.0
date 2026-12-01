export interface Solution {
  slug: string;
  type: "Sprint" | "Starter" | "Assessment" | "Monthly";
  duration: string;
  title: string;
  outcome: string;
  description: string;
  deliverables: string[];
  idealFor: string[];
  priceLabel?: string;
}

export const solutions: Solution[] = [
  // ── Reputation & Growth ────────────────────────────────────────────────
  {
    slug: "google-business-profile-starter",
    type: "Starter",
    duration: "1–2 weeks",
    title: "Google Business Profile Starter",
    outcome: "A verified, complete profile that shows up when local customers search.",
    description:
      "We create or claim your Google Business Profile, guide you through Google's verification, and set it up properly — categories, services, hours, photos, and a description written for the searches your customers actually make.",
    deliverables: [
      "Profile created or claimed",
      "Verification support until approved",
      "Categories, services, and hours set correctly",
      "Keyword-aware description and first photo set",
    ],
    idealFor: ["New businesses", "Unverified or suspended profiles", "Businesses opening a new location"],
    priceLabel: "Fixed fee",
  },
  {
    slug: "reputation-audit",
    type: "Assessment",
    duration: "3–5 days",
    title: "Reputation Audit",
    outcome: "A clear picture of how customers see you online, and what to fix first.",
    description:
      "We review your Google profile, reviews, and wider online presence. You get a plain-language report showing what helps you, what hurts you, which reviews may break platform policy, and a prioritised action plan.",
    deliverables: [
      "Profile and listing health check",
      "Review analysis: ratings, themes, and response gaps",
      "Reviews that may break platform policy, flagged",
      "Prioritised 30-day action plan",
    ],
    idealFor: ["Businesses losing customers to bad reviews", "Agencies onboarding a client", "Owners about to invest in marketing"],
    priceLabel: "Fixed fee",
  },
  {
    slug: "review-management-monthly",
    type: "Monthly",
    duration: "Ongoing",
    title: "Review Management",
    outcome: "Every review answered, steady new reviews, and problems handled the right way.",
    description:
      "We monitor your reviews, write professional responses, help you ask happy customers for reviews in a way Google allows, and report reviews that break policy through official channels. You get a short report every month.",
    deliverables: [
      "Review monitoring and responses",
      "Policy-compliant review requests",
      "Policy-based reporting of violating reviews",
      "Monthly profile updates and report",
    ],
    idealFor: ["Local businesses", "Clinics and professional services", "Agencies (white-label available)"],
    priceLabel: "Monthly",
  },
  {
    slug: "b2b-lead-list-sprint",
    type: "Sprint",
    duration: "1 week",
    title: "B2B Lead List Sprint",
    outcome: "A researched list of decision-makers that matches your ideal customer.",
    description:
      "Tell us who you sell to. We research the companies, find the right decision-makers, check their contact details, and deliver a clean, ready-to-use list for your outreach.",
    deliverables: [
      "Ideal customer profile agreed up front",
      "Researched company and contact list",
      "Checked emails and LinkedIn profiles",
      "Spreadsheet ready for your CRM",
    ],
    idealFor: ["Sales teams", "Agencies", "Founders starting outbound"],
    priceLabel: "Per list",
  },
  // ── Technology ─────────────────────────────────────────────────────────
  {
    slug: "ai-opportunity-sprint",
    type: "Sprint",
    duration: "2 weeks",
    title: "AI Opportunity Sprint",
    outcome: "A ranked, costed roadmap of where AI actually pays off.",
    description:
      "We interview your team, audit your workflows and data, and return a prioritized set of AI opportunities with feasibility, risk, and expected impact — plus a working proof-of-concept for the top candidate.",
    deliverables: [
      "Opportunity map with impact/effort scoring",
      "Data & readiness assessment",
      "One working proof-of-concept",
      "Sequenced 90-day build plan",
    ],
    idealFor: ["Teams exploring AI", "Operations leaders", "Founders scoping v1"],
    priceLabel: "Fixed scope",
  },
  {
    slug: "saas-mvp-sprint",
    type: "Sprint",
    duration: "6 weeks",
    title: "SaaS MVP Sprint",
    outcome: "A shippable, sellable first version of your product.",
    description:
      "From architecture to auth, billing, and a polished front end — a focused MVP built to real engineering standards so it can carry your first paying customers, not just a demo.",
    deliverables: [
      "Product architecture & data model",
      "Auth, billing, and core flows",
      "Deployed staging + production",
      "Handover docs & runbook",
    ],
    idealFor: ["Funded founders", "Product teams", "Internal ventures"],
    priceLabel: "Fixed scope",
  },
  {
    slug: "workflow-automation-sprint",
    type: "Sprint",
    duration: "3 weeks",
    title: "Workflow Automation Sprint",
    outcome: "One painful manual process, fully automated.",
    description:
      "We take a high-friction operational workflow — data entry, routing, reconciliation — and replace it with an observable, retrying automation your team can trust.",
    deliverables: [
      "Process map & integration plan",
      "Production automation with retries",
      "Observability & alerting",
      "Team training session",
    ],
    idealFor: ["Ops-heavy teams", "Agencies", "Back-office functions"],
    priceLabel: "Fixed scope",
  },
  {
    slug: "secure-portal-starter",
    type: "Starter",
    duration: "4 weeks",
    title: "Secure Portal Starter",
    outcome: "A branded, secure client portal you can launch.",
    description:
      "Per-client workspaces, secure document exchange, and a full audit log — white-labeled to your brand and ready to onboard real clients.",
    deliverables: [
      "Multi-tenant portal foundation",
      "Document sharing + audit log",
      "White-label theming",
      "Deployment & handover",
    ],
    idealFor: ["Professional services", "Agencies", "Finance & legal teams"],
    priceLabel: "Starter package",
  },
  {
    slug: "rag-knowledge-base-starter",
    type: "Starter",
    duration: "4 weeks",
    title: "RAG Knowledge Base Starter",
    outcome: "Grounded answers over your own documents.",
    description:
      "A retrieval system that answers questions from your knowledge base with citations, freshness controls, and evaluation so you can trust what it says.",
    deliverables: [
      "Document ingestion pipeline",
      "Grounded, cited answering",
      "Evaluation harness",
      "Embeddable chat surface",
    ],
    idealFor: ["Support teams", "Knowledge-heavy orgs", "Internal enablement"],
    priceLabel: "Starter package",
  },
  {
    slug: "dashboard-starter",
    type: "Starter",
    duration: "3 weeks",
    title: "Dashboard Starter",
    outcome: "One reliable place to see the numbers that matter.",
    description:
      "We wire your operational data into a fast, self-serve dashboard with a trustworthy data model underneath — no more copy-pasting spreadsheets.",
    deliverables: [
      "Data model & pipeline",
      "Core dashboards",
      "Access control",
      "Refresh & monitoring",
    ],
    idealFor: ["Leadership teams", "Operators", "Client reporting"],
    priceLabel: "Starter package",
  },
  {
    slug: "ai-readiness-assessment",
    type: "Assessment",
    duration: "1 week",
    title: "AI Readiness Assessment",
    outcome: "An honest read on whether you're ready to build.",
    description:
      "A structured review of your data, tooling, and processes against what production AI actually requires — with a clear go / not-yet recommendation.",
    deliverables: [
      "Readiness scorecard",
      "Risk & gap analysis",
      "Prioritized recommendations",
      "Executive summary",
    ],
    idealFor: ["Leadership", "Teams pre-investment", "Risk & compliance"],
    priceLabel: "Fixed fee",
  },
  {
    slug: "architecture-review",
    type: "Assessment",
    duration: "1 week",
    title: "Software Architecture Review",
    outcome: "A clear-eyed map of your system's risks and next moves.",
    description:
      "Senior review of your codebase and infrastructure — scalability, security, and maintainability — delivered as prioritized, actionable findings.",
    deliverables: [
      "Architecture assessment",
      "Risk register",
      "Prioritized remediation plan",
      "Technical walkthrough",
    ],
    idealFor: ["Scaling teams", "Post-acquisition", "Pre-fundraise diligence"],
    priceLabel: "Fixed fee",
  },
];

export function getSolution(slug: string) {
  return solutions.find((s) => s.slug === slug);
}
