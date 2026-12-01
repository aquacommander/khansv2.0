export interface ResourceSection {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface Resource {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  /** ISO date, used for the byline and structured data. */
  date: string;
  body: ResourceSection[];
}

export const resources: Resource[] = [
  {
    slug: "google-business-profile-checklist",
    category: "Guide",
    title: "Google Business Profile: a practical setup checklist",
    excerpt:
      "What to get right before and after verification, so your profile shows up when nearby customers search.",
    readTime: "6 min",
    date: "2026-12-01",
    body: [
      {
        paragraphs: [
          "For most local businesses, the Google Business Profile is the first thing a customer sees: before the website, before a phone call. It decides whether you appear on Google Maps, what people read about you, and whether they tap \"Call\" or move on to the next result.",
          "Setting it up takes an afternoon. Setting it up well takes a little more care. This is the checklist we follow for every client.",
        ],
      },
      {
        heading: "1. Before you create anything",
        bullets: [
          "Search Google Maps for your business name. If a profile already exists, claim it rather than creating a duplicate. Duplicates split your reviews and can get both listings suspended.",
          "Decide on your exact business name as it appears on your signage and documents. Adding keywords or locations to the name breaks Google's guidelines.",
          "Decide whether customers visit you (a storefront) or you visit them (a service-area business). This changes how your address is shown.",
        ],
      },
      {
        heading: "2. Verification",
        paragraphs: [
          "Google must verify that you run the business before your profile goes fully live. Google decides which methods are available to you. Depending on the business, that can be a phone call or text, an email, a postcard, or a short video showing your location, signage, and proof that you manage the business.",
          "Video verification is now common. Plan it before you start: show the street or building, your signage, the inside of the premises, and something only the owner can access, such as the till, tools, or business documents, in one continuous recording.",
          "Make sure the details you entered match what the video shows. Most rejected verifications come from a mismatch between the address or name on the profile and what Google sees.",
        ],
      },
      {
        heading: "3. The details that drive visibility",
        bullets: [
          "Primary category: the single most important ranking setting. Choose the one that describes what you are, not everything you do.",
          "Secondary categories and services: add the ones that genuinely apply, so you appear for related searches.",
          "Hours, including holiday hours. Wrong opening times are one of the fastest ways to earn a bad review.",
          "A description that explains, in plain language, what you do and where, using the words customers actually search for.",
          "Real photos of the outside, inside, team, and work. Profiles with current photos get more clicks and direction requests.",
        ],
      },
      {
        heading: "4. After it goes live",
        paragraphs: [
          "A profile is not a one-time job. Google rewards profiles that stay active: new photos, updates and offers posted regularly, questions answered, and every review replied to.",
          "Reviews matter most. Ask every satisfied customer, make it easy with a direct link, and never offer rewards for reviews or ask only happy customers. Both break Google's policies.",
        ],
      },
      {
        heading: "Where we help",
        paragraphs: [
          "We set up, verify, and optimise Google Business Profiles for businesses and for agencies that need a white-label partner. If your profile is unverified, suspended, or simply not showing up, send us a message and we'll tell you what's going on.",
        ],
      },
    ],
  },
  {
    slug: "responding-to-negative-reviews",
    category: "Playbook",
    title: "How to respond to a negative Google review",
    excerpt:
      "A calm, public reply can win back more trust than the review cost you. Here's the approach we use.",
    readTime: "5 min",
    date: "2026-12-01",
    body: [
      {
        paragraphs: [
          "A one-star review feels personal. But the reply isn't really for the reviewer: it's for every future customer who reads both. A thoughtful response shows that you listen and fix problems, and that is often more reassuring than a page of perfect five-star reviews.",
        ],
      },
      {
        heading: "Reply, and reply soon",
        paragraphs: [
          "Aim to respond within a day or two. An unanswered complaint looks like indifference. If you need to look into what happened first, a short holding reply is better than silence.",
        ],
      },
      {
        heading: "A simple structure that works",
        bullets: [
          "Thank them for the feedback, even when it stings.",
          "Acknowledge the specific problem in one sentence. Don't copy and paste the same reply everywhere.",
          "Explain briefly what you've done or will do about it, without excuses or blame.",
          "Move the conversation offline: give a name and a direct phone number or email.",
          "Keep it short. Three or four sentences is plenty.",
        ],
      },
      {
        heading: "What to avoid",
        bullets: [
          "Arguing about the facts in public, even if you're right.",
          "Sharing any customer details, booking information, or private conversations.",
          "Offering refunds or rewards in exchange for changing or deleting the review.",
          "Getting friends, staff, or paid services to post positive reviews to bury it. Google detects this and can remove reviews or restrict your profile.",
        ],
      },
      {
        heading: "When the review breaks the rules",
        paragraphs: [
          "Some reviews aren't honest feedback: they're spam, written by someone who was never a customer, posted by a competitor, or contain hate speech or personal information. Those can be reported to Google through the official process. See our guide on what can and can't be removed.",
          "Even while a report is under review, post a calm, factual reply. Readers will see it either way.",
        ],
      },
    ],
  },
  {
    slug: "what-reviews-can-be-removed",
    category: "Article",
    title: "Fake and abusive reviews: what can actually be removed",
    excerpt:
      "No one can delete a review just because it's negative. But reviews that break Google's policies can be reported, and often removed.",
    readTime: "6 min",
    date: "2026-12-01",
    body: [
      {
        paragraphs: [
          "Anyone who promises to \"delete your bad reviews\" is either breaking Google's rules or making a promise they can't keep. Google does not remove reviews because a business disagrees with them. It does remove reviews that break its content policies, and that is where a policy-based approach works.",
        ],
      },
      {
        heading: "Reviews that break Google's policies",
        paragraphs: ["Google's policies for user-contributed content cover, among other things:"],
        bullets: [
          "Spam and fake content, including reviews from people who were never customers, or several reviews posted by one person.",
          "Off-topic reviews that aren't about a real experience with the business, such as political rants or complaints about something else.",
          "Conflicts of interest, such as reviews from competitors or current or former employees.",
          "Harassment, hate speech, threats, and offensive content.",
          "Personal information, such as someone's phone number or home address.",
          "Impersonation of a person or business.",
        ],
      },
      {
        heading: "How reporting works",
        paragraphs: [
          "A business owner can flag a review from Google Maps, Google Search, or their Business Profile, and choose the policy it breaks. Google then reviews it. Owners can track the status of their reports in Google's review management tool, and in some cases appeal a decision.",
          "Outcomes depend on evidence. A clear, specific report, pointing to the exact policy and showing why the review breaks it, is far more effective than a vague complaint. Some reports are rejected, and no honest provider can guarantee a result.",
        ],
      },
      {
        heading: "What we do",
        paragraphs: [
          "We audit your reviews, identify the ones that may genuinely break policy, document the reasons, and report them through the official channels. For everything else, we help you respond well and build a steady flow of genuine reviews, which is what protects a rating over time.",
          "We never post fake reviews, buy reviews, or use methods that put your profile at risk.",
        ],
      },
    ],
  },
  {
    slug: "b2b-lead-lists-that-convert",
    category: "Guide",
    title: "Building a B2B lead list that actually converts",
    excerpt:
      "Bigger lists don't win deals. The right companies, the right people, and accurate contact details do.",
    readTime: "5 min",
    date: "2026-12-01",
    body: [
      {
        paragraphs: [
          "Most outbound campaigns fail before the first email is sent, because the list is wrong. A bought list of thousands of contacts brings bounces, spam complaints, and replies from people who were never going to buy. A smaller, well-researched list does far better.",
        ],
      },
      {
        heading: "Start with your ideal customer",
        bullets: [
          "Industry and niche: be specific. \"Dental clinics in the UK\" beats \"healthcare\".",
          "Company size, by employees or revenue, that matches what you can serve.",
          "Location and language.",
          "Signals that they need you now: hiring, recent funding, a new location, or poor online reviews.",
        ],
      },
      {
        heading: "Find the decision-maker, not just a contact",
        paragraphs: [
          "For each company, identify the person who owns the problem you solve, and usually one alternative. A generic info@ address rarely reaches the person who decides.",
        ],
      },
      {
        heading: "Check before you send",
        paragraphs: [
          "Emails go stale quickly as people change jobs. Checking each address before a campaign protects your sender reputation and keeps your emails out of spam folders. Cross-checking against a current LinkedIn profile confirms the person is still in the role.",
        ],
      },
      {
        heading: "Deliver it ready to use",
        paragraphs: [
          "A good list arrives clean: consistent columns, no duplicates, and notes on why each company fits. That way it can go straight into your CRM or outreach tool.",
          "This is exactly what our B2B lead generation service delivers. Tell us who you sell to and we'll build the list.",
        ],
      },
    ],
  },
  {
    slug: "ai-that-ships",
    category: "Playbook",
    title: "AI that ships: from demo to production",
    excerpt:
      "The engineering practices that separate a compelling demo from a system you can put in front of customers.",
    readTime: "6 min",
    date: "2026-12-01",
    body: [
      {
        paragraphs: [
          "Building an impressive AI demo takes days. Building one that works reliably for real customers, with their messy data and unexpected questions, takes discipline. These are the practices we use to get from one to the other.",
        ],
      },
      {
        heading: "Define \"good\" before you build",
        paragraphs: [
          "Collect real examples of the inputs the system will see and what a correct answer looks like. That set becomes your evaluation, and every change to prompts, models, or retrieval is measured against it. Without it, you're tuning by feel.",
        ],
      },
      {
        heading: "Ground answers in your data",
        paragraphs: [
          "For anything factual, answers should come from your own documents, with citations a person can check. When the information isn't there, the system should say so instead of guessing.",
        ],
      },
      {
        heading: "Design for failure",
        bullets: [
          "Set limits on inputs, costs, and usage from the start.",
          "Have a clear fallback when the model or a provider is unavailable.",
          "Send uncertain results to a human instead of hiding them.",
          "Log enough to understand what happened when something goes wrong.",
        ],
      },
      {
        heading: "Ship in small steps",
        paragraphs: [
          "We demonstrate working software every week. Real users see real progress early, problems surface while they're cheap to fix, and there's never a big surprise at the end of a project.",
        ],
      },
    ],
  },
];

export const resourceCategories = ["Article", "Guide", "Playbook"];

export function getResource(slug: string) {
  return resources.find((r) => r.slug === slug);
}
