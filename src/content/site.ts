/**
 * Brand + contact details for The RightNow Tech (from Adam's brand kit).
 * Values marked TODO still need a real answer — search for "TODO(brand)".
 */
export const site = {
  name: "RightNow Tech",
  legalName: "The RightNow Tech",
  tagline: "Reputation. Trust. Results.",
  description:
    "The RightNow Tech helps businesses grow, protect, and succeed online — Google Business Profile and reputation management, B2B lead generation, and AI, web, and cloud solutions built to hold up in production.",
  founder: "Adam Zeeshan",
  version: "v1.0",
  availability: "Taking new clients", // TODO(brand): confirm availability line
  // The info@ mailbox lives on Hostinger email (same domain).
  email: "info@therightnowtech.com",
  phone: "+92 336 5690000", // mobile / WhatsApp
  landline: "" as string, // TODO(brand): office landline, e.g. "+92 51 123 4567" — shown once set
  whatsapp: "https://wa.me/923365690000",
  // TODO(brand): paste the Google Maps link of the business profile once it's verified
  mapsUrl: "" as string,
  location: {
    city: "Islamabad",
    region: "Pakistan",
    timezone: "Asia/Karachi",
  },
  // Production URL for metadata + sitemap. Set NEXT_PUBLIC_SITE_URL once you
  // have a domain; on Vercel it otherwise uses the project's production URL.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://therightnowtech.com"), // domain coming soon — set NEXT_PUBLIC_SITE_URL once live
} as const;

/** Profiles shown in the footer and on the contact page. */
export const socials = [
  { key: "upwork", label: "Upwork", href: "https://www.upwork.com/freelancers/~01cbd5b9a6e0f2d8b3" },
  { key: "fiverr", label: "Fiverr", href: "https://www.fiverr.com/adamzeshan1" },
  { key: "whatsapp", label: "WhatsApp", href: "https://wa.me/923365690000" },
] as const;

export type SocialKey = (typeof socials)[number]["key"];

export const primaryNav = [
  { label: "Services", href: "/services" },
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
      { label: "Services", href: "/services" },
      { label: "Solutions", href: "/solutions" },
      { label: "Demo Lab", href: "/demo-lab" },
      { label: "Work", href: "/work" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Google Business Profile", href: "/services/google-business-profile" },
      { label: "Reviews & Reputation", href: "/services/reputation-and-growth" },
      { label: "B2B Lead Generation", href: "/services/b2b-lead-generation" },
      { label: "AI & Automation", href: "/services/ai-and-automation" },
      { label: "Web & Mobile", href: "/services/web-and-mobile" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/company/about" },
      { label: "Industries", href: "/industries" },
      { label: "Resources", href: "/resources" },
      { label: "Tech Blog", href: "/blog" },
      { label: "Careers", href: "/company/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
] as const;
