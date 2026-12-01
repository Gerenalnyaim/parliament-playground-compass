import { uid } from "./names";
import type { GovPost, Government } from "./types";

export const GOVERNMENT_SYSTEMS: { id: string; label: string; heads: string[] }[] = [
  { id: "parliamentary-republic", label: "Parliamentary republic", heads: ["President", "Prime Minister", "Deputy Prime Minister"] },
  { id: "presidential-republic", label: "Presidential republic", heads: ["President", "Vice-President"] },
  { id: "semi-presidential-republic", label: "Semi-presidential republic", heads: ["President", "Prime Minister"] },
  { id: "constitutional-monarchy", label: "Constitutional monarchy", heads: ["Monarch", "Prime Minister", "Deputy Prime Minister"] },
  { id: "absolute-monarchy", label: "Absolute monarchy", heads: ["Monarch", "Crown Prince", "Grand Vizier"] },
  { id: "directorial-republic", label: "Directorial republic", heads: ["President of the Council", "Vice-President of the Council"] },
  { id: "one-party-socialist-state", label: "One-party socialist state", heads: ["General Secretary", "Chairman of the Presidium", "Premier"] },
  { id: "jamahiriya", label: "Jamahiriya", heads: ["Brotherly Leader", "Secretary-General of the General People's Congress", "Secretary of the General People's Committee"] },
  { id: "council-republic", label: "Council (soviet) republic", heads: ["Chairman of the Central Executive Committee", "Chairman of the Council of People's Commissars"] },
  { id: "islamic-republic", label: "Islamic republic", heads: ["Supreme Leader", "President", "First Vice-President"] },
  { id: "theocracy", label: "Theocracy", heads: ["High Priest", "Chancellor"] },
  { id: "military-junta", label: "Military junta", heads: ["Chairman of the Junta", "Deputy Chairman"] },
  { id: "federal-republic", label: "Federal republic", heads: ["President", "Chancellor", "Vice-Chancellor"] },
  { id: "corporatist-state", label: "Corporatist state", heads: ["Head of State", "President of the Council", "Minister of Corporations"] },
  { id: "confederal-commune", label: "Democratic confederalism", heads: ["Co-Chair", "Co-Chair", "Executive Council Speaker"] },
  { id: "provisional-government", label: "Provisional government", heads: ["Chairman of the Provisional Government"] },
];

export const DEFAULT_MINISTRIES = [
  "Foreign Affairs",
  "Interior",
  "Finance",
  "Defence",
  "Justice",
  "Economy",
  "Labour",
  "Health",
  "Education",
  "Environment",
  "Agriculture",
  "Transport",
];

const post = (title: string): GovPost => ({ id: uid(), title, partyId: null, holder: "", portrait: "" });

export function systemLabel(id: string): string {
  return GOVERNMENT_SYSTEMS.find((s) => s.id === id)?.label ?? id;
}

/** Typical posts for a system: its heads of state/government, then the standard ministries. */
export function defaultPosts(system: string): GovPost[] {
  const heads = GOVERNMENT_SYSTEMS.find((s) => s.id === system)?.heads ?? ["Head of State", "Head of Government"];
  return [...heads, ...DEFAULT_MINISTRIES.map((m) => `Minister of ${m}`)].map(post);
}

export function defaultGovernment(): Government {
  return { system: "parliamentary-republic", posts: defaultPosts("parliamentary-republic") };
}

export function normalizeGovernment(g: Partial<Government> | undefined): Government {
  if (!g || !Array.isArray(g.posts)) return defaultGovernment();
  return {
    system: g.system || "parliamentary-republic",
    posts: g.posts.map((p) => ({ ...post(p.title ?? "Post"), ...p })),
  };
}

/** How many posts each party holds. */
export function postsByParty(gov: Government): Record<string, number> {
  const out: Record<string, number> = {};
  for (const p of gov.posts) if (p.partyId) out[p.partyId] = (out[p.partyId] ?? 0) + 1;
  return out;
}

/** Hand out posts round-robin to coalition parties in proportion to their seats (D'Hondt on posts). */
export function distributePosts(gov: Government, parties: { id: string; seats: number }[]): Government {
  const pool = parties.filter((p) => p.seats > 0);
  if (!pool.length) return gov;
  const won: Record<string, number> = {};
  const posts = gov.posts.map((g) => {
    let best = pool[0]!;
    let bestQ = -1;
    for (const p of pool) {
      const q = p.seats / ((won[p.id] ?? 0) + 1);
      if (q > bestQ) {
        bestQ = q;
        best = p;
      }
    }
    won[best.id] = (won[best.id] ?? 0) + 1;
    return { ...g, partyId: best.id };
  });
  return { ...gov, posts };
}
