export interface Member {
  name: string;
  role: string;
  /** Path under /public. Omit to show an initials avatar instead. */
  image?: string;
  bio: string;
  founder?: boolean;
  tone: string;
}

// TODO(brand): replace with the real RightNow team (name, role, bio, photo).
// Drop photos into public/media/team/<name>.jpg and set `image`.
export const team: Member[] = [
  {
    name: "Founder Name",
    role: "Founder · CEO",
    bio: "Sets the direction and personally reviews every AI system RightNow ships.",
    founder: true,
    tone: "var(--accent)",
  },
  {
    name: "Team Member",
    role: "AI & Backend Engineer",
    bio: "Builds the agents, model pipelines, and backends that power client systems.",
    tone: "var(--accent-2)",
  },
  {
    name: "Team Member",
    role: "Frontend Engineer & Designer",
    bio: "Turns AI systems into interfaces people actually want to use.",
    tone: "var(--accent-4)",
  },
  {
    name: "Team Member",
    role: "Data & Infrastructure Engineer",
    bio: "Keeps data flowing and infrastructure reliable — pipelines, warehousing, and deploys.",
    tone: "var(--accent-3)",
  },
];
