import { uid } from "./names";
import type { GovPost, Government, PostGroup } from "./types";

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

export const GOV_KINDS: { id: string; label: string }[] = [
  { id: "single-majority", label: "Single-party majority" },
  { id: "single-minority", label: "Single-party minority" },
  { id: "majority-coalition", label: "Majority coalition" },
  { id: "minority-coalition", label: "Minority coalition" },
  { id: "grand-coalition", label: "Grand coalition" },
  { id: "national-unity", label: "Government of national unity" },
  { id: "popular-front", label: "Popular front" },
  { id: "one-party", label: "One-party rule" },
  { id: "dominant-party", label: "Dominant-party government" },
  { id: "technocratic", label: "Technocratic government" },
  { id: "caretaker", label: "Caretaker government" },
  { id: "provisional", label: "Provisional government" },
  { id: "military", label: "Military government" },
  { id: "cohabitation", label: "Cohabitation" },
];

export const POST_GROUPS: { id: PostGroup; label: string; hint: string }[] = [
  { id: "head", label: "Leadership", hint: "Heads of state and government and their deputies" },
  { id: "cabinet", label: "Cabinet", hint: "Ministers with a seat at the cabinet table" },
  { id: "junior", label: "Junior ministers", hint: "State secretaries and deputy ministers" },
];

/** Systems whose first head post (monarch, ceremonial president) is above party politics. */
const CEREMONIAL_HEAD = new Set(["parliamentary-republic", "constitutional-monarchy", "absolute-monarchy", "federal-republic", "theocracy"]);
const ONE_PARTY = new Set(["one-party-socialist-state", "jamahiriya", "military-junta", "absolute-monarchy"]);

export const post = (title: string, group: PostGroup = "cabinet", partyId: string | null = null, holder = ""): GovPost => ({
  id: uid(),
  title,
  partyId,
  holder,
  portrait: "",
  group,
});

export function systemLabel(id: string): string {
  return GOVERNMENT_SYSTEMS.find((s) => s.id === id)?.label ?? id;
}

export function kindLabel(id: string): string {
  return GOV_KINDS.find((k) => k.id === id)?.label ?? "";
}

/** Typical posts for a system: its heads of state/government, then the standard ministries. */
export function defaultPosts(system: string): GovPost[] {
  const heads = GOVERNMENT_SYSTEMS.find((s) => s.id === system)?.heads ?? ["Head of State", "Head of Government"];
  return [...heads.map((h) => post(h, "head")), ...DEFAULT_MINISTRIES.map((m) => post(`Minister of ${m}`))];
}

export function defaultGovernment(): Government {
  return { system: "parliamentary-republic", name: "", kind: "", supportIds: [], posts: defaultPosts("parliamentary-republic") };
}

export function normalizeGovernment(g: Partial<Government> | undefined): Government {
  if (!g || !Array.isArray(g.posts)) return defaultGovernment();
  const system = g.system || "parliamentary-republic";
  const heads = GOVERNMENT_SYSTEMS.find((s) => s.id === system)?.heads ?? [];
  return {
    system,
    name: g.name ?? "",
    kind: g.kind ?? "",
    supportIds: [...(g.supportIds ?? [])],
    posts: g.posts.map((p, i) => ({ ...post(p.title ?? "Post", i < heads.length ? "head" : "cabinet"), ...p })),
  };
}

/** Government type when none was chosen, from how many parties govern and whether they hold a majority. */
export function autoKind(system: string, govSeats: number, govParties: number, majority: number): string {
  if (!govParties) return "";
  if (ONE_PARTY.has(system)) return "one-party";
  if (govParties === 1) return govSeats >= majority ? "single-majority" : "single-minority";
  return govSeats >= majority ? "majority-coalition" : "minority-coalition";
}

export interface ExplicitPost {
  title: string;
  partyId: string | null;
  holder?: string;
  group?: PostGroup;
}

/**
 * A full government for a template: leadership goes to the leading (first) governing party,
 * deputies to the second, ministries are shared by seats (D'Hondt). Explicit posts replace the
 * typical post with the same title, or are added.
 */
export function buildGovernment(
  system: string,
  govParties: { id: string; seats: number }[],
  explicit: ExplicitPost[] = [],
  extra: Partial<Pick<Government, "name" | "kind" | "supportIds">> = {},
): Government {
  const base = defaultPosts(system);
  const lead = govParties[0]?.id ?? null;
  const second = govParties[1]?.id ?? lead;
  const heads = base.filter((p) => p.group === "head");
  heads.forEach((h, i) => {
    if (i === 0 && CEREMONIAL_HEAD.has(system)) h.partyId = null;
    else if (i === (CEREMONIAL_HEAD.has(system) ? 1 : 0)) h.partyId = lead;
    else h.partyId = second;
  });
  const cabinet = distributePosts(
    { ...defaultGovernment(), posts: base.filter((p) => p.group !== "head") },
    govParties,
  ).posts;
  let posts = [...heads, ...cabinet];
  for (const e of explicit) {
    const i = posts.findIndex((p) => p.title.toLowerCase() === e.title.toLowerCase());
    const next = post(e.title, e.group ?? posts[i]?.group ?? "cabinet", e.partyId, e.holder ?? "");
    if (i >= 0) posts[i] = next;
    else posts = [...posts, next];
  }
  // Keep leadership first, then cabinet, then junior posts.
  const order: PostGroup[] = ["head", "cabinet", "junior"];
  posts.sort((a, b) => order.indexOf(a.group) - order.indexOf(b.group));
  return { system, name: extra.name ?? "", kind: extra.kind ?? "", supportIds: extra.supportIds ?? [], posts };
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
  const posts = gov.posts.map((g, index) => {
    // A monarch or ceremonial president is not handed to a coalition party.
    if (index === 0 && g.group === "head" && CEREMONIAL_HEAD.has(gov.system)) return g;
    let best = pool[0];
    if (!best) return g;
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
