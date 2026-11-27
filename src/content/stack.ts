export interface StackGroup {
  label: string;
  tools: string[];
}

export const techStack: StackGroup[] = [
  {
    label: "AI",
    tools: ["OpenAI", "Anthropic", "Llama", "LangGraph", "pgvector", "Modal", "Weights & Biases"],
  },
  {
    label: "Frontend",
    tools: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion", "Astro"],
  },
  {
    label: "Backend",
    tools: ["Node.js", "Go", "Python", "Rust", "FastAPI", "tRPC"],
  },
  {
    label: "Data",
    tools: ["PostgreSQL", "Snowflake", "BigQuery", "dbt", "Redis", "ClickHouse"],
  },
  {
    label: "Infrastructure",
    tools: ["AWS", "GCP", "Docker", "Terraform", "Vercel", "GitHub Actions"],
  },
  {
    label: "Auth & Billing",
    tools: ["Stripe", "Auth0", "WorkOS", "Clerk"],
  },
];

export const heroMetrics = [
  // Commitments, not track record. Once you have real results, you can swap
  // these for measured numbers (e.g. "12 agents in production").
  { value: "2 wks", label: "To a working proof-of-concept" },
  { value: "Weekly", label: "Working software demos" },
  { value: "1 day", label: "Reply to every enquiry" },
];
