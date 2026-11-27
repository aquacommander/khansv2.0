/**
 * Brand + contact details for RightNow.
 * Values marked TODO are placeholders — search the repo for "TODO(brand)"
 * to find every value that still needs a real answer.
 */
export const site = {
  name: "RightNow", // TODO(brand): confirm spelling (RightNow / rightnow / RIGHTNOW)
  legalName: "RightNow AI LLC", // TODO(brand): legal entity name
  tagline: "AI agents that work for you — right now.", // TODO(brand)
  description:
    "RightNow is an AI agency that designs, builds, and runs AI agents, automations, and intelligent software for businesses — shipped fast, measured, and supported in production.",
  founder: "Founder Name", // TODO(brand): founder's full name
  version: "v1.0",
  availability: "Available · Q1 2027", // TODO(brand)
  email: "hello@rightnow.example", // TODO(brand): real inbox
  phone: "+1 (555) 010-0000", // TODO(brand)
  location: {
    city: "Your City", // TODO(brand)
    region: "Region, Country", // TODO(brand)
    address: "123 Placeholder St, Your City", // TODO(brand)
    timezone: "America/New_York", // TODO(brand): IANA timezone for the clock
    station: "Remote-first", // TODO(brand)
    coordinates: "40.7128° N, 74.0060° W", // TODO(brand)
    lat: 40.7128,
    lng: -74.006,
  },
  // Production URL for metadata + sitemap. Set NEXT_PUBLIC_SITE_URL once you
  // have a domain; on Vercel it otherwise uses the project's production URL.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://rightnow.example"), // TODO(brand): production domain
} as const;

/** Social profiles shown in the footer. Update the handles to the real ones. */
export const socials = [
  // TODO(brand): replace with real handles
  { key: "x", label: "X", href: "https://x.com/rightnow" },
  { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/rightnow" },
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/rightnow" },
  { key: "youtube", label: "YouTube", href: "https://www.youtube.com/@rightnow" },
] as const;

export type SocialKey = (typeof socials)[number]["key"];

export const primaryNav = [
  { label: "What We Build", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Demo Lab", href: "/demo-lab" },
  { label: "Work", href: "/work" },
  { label: "Resources", href: "/resources" },
  { label: "Company", href: "/company" },
] as const;

export const footerColumns = [
  {
    title: "Studio",
    links: [
      { label: "What We Build", href: "/services" },
      { label: "Solutions", href: "/solutions" },
      { label: "Demo Lab", href: "/demo-lab" },
      { label: "Selected Work", href: "/work" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Disciplines",
    links: [
      { label: "AI & Automation", href: "/services/ai-and-automation" },
      { label: "SaaS & Product", href: "/services/saas-and-product" },
      { label: "Web & Mobile", href: "/services/web-and-mobile" },
      { label: "Data & Reporting", href: "/services/data-and-reporting" },
      { label: "Cloud & DevOps", href: "/services/cloud-and-devops" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/company/about" },
      { label: "Industries", href: "/industries" },
      { label: "Resources", href: "/resources" },
      { label: "Careers", href: "/company/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
] as const;
