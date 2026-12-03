export interface Member {
  name: string;
  role: string;
  /** Path under /public. Omit to show an initials avatar instead. */
  image?: string;
  bio: string;
  founder?: boolean;
  tone: string;
}

// The RightNow Tech directors. Photos live in public/media/team/.
export const team: Member[] = [
  {
    name: "Adam Zeeshan",
    role: "Founder · Director",
    image: "/media/team/adam-zeeshan-v2.jpg",
    bio: "Founded The RightNow Tech and leads every client relationship, from reputation and local visibility to AI and web projects.",
    founder: true,
    tone: "var(--accent)",
  },
  {
    name: "Muhammad Shehzad",
    role: "Director",
    image: "/media/team/muhammad-shehzad.jpg",
    bio: "Director at The RightNow Tech.",
    tone: "var(--accent-2)",
  },
  {
    name: "Amjad Nawaz",
    role: "Director",
    image: "/media/team/amjad-nawaz.jpg",
    bio: "Director at The RightNow Tech.",
    tone: "var(--accent-3)",
  },
];
