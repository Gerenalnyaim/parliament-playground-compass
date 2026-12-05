import { profile } from "../issues";
import { defaultGovernment, post } from "../government";
import { templateIdeologies } from "./ideology-profiles";
import { makeParty, parliamentExtras } from "../presets";
import { uid } from "../names";
import type { AllocationMethod, ChamberShape, Parliament, Party, PostGroup } from "../types";

/** [name, abbreviation, colour, seats, economic -10..10, social -10..10, ideologies, extra] */
export type Row = [
  name: string,
  abbreviation: string,
  color: string,
  seats: number,
  economic: number,
  social: number,
  ideologies?: string[],
  extra?: Partial<Party> & { overrides?: Record<string, number> },
];

export interface ChamberOptions {
  name: string;
  country: string;
  totalSeats?: number;
  shape?: ChamberShape;
  method?: AllocationMethod;
  threshold?: number;
  voters?: number;
  validVotes?: number;
  electorate?: number;
  /** What to do with seats not covered by the rows. */
  remainder?: "vacant";
  /** Abbreviations of governing parties. */
  government?: string[];
  support?: string[];
  system?: string;
  governmentName?: string;
  governmentKind?: string;
  /** Verified posts only for real templates; unrecorded ministries remain unassigned. */
  posts?: { title: string; party?: string; holder?: string; group?: PostGroup }[];
  blocs?: { name: string; color: string; members: string[]; leader?: string; minors?: string[]; ideologies: string[] }[];
}

export function buildChamber(opts: ChamberOptions, rows: Row[]): Parliament {
  const listed = rows.reduce((s, r) => s + r[3], 0);
  const total = Math.max(opts.totalSeats ?? listed, listed);
  // Never invent an "Others" party to conceal an incomplete seat breakdown.
  const parties = rows.map(([name, abbreviation, color, seats, e, s, ideologies = [], extra = {}]) => {
    const { overrides, ...rest } = extra;
    return makeParty({
      name,
      abbreviation,
      color,
      seats,
      ideologies: templateIdeologies(ideologies, e, s),
      votes: Math.round((seats / total) * 1000) / 10,
      positions: profile(Math.round(e * 10), Math.round(s * 10), overrides),
      ...rest,
    });
  });

  const gov = new Set(opts.government ?? []);
  const id = (abbr: string | undefined) => parties.find((p) => p.abbreviation === abbr)?.id ?? null;
  const ids = (abbrs: string[]) => abbrs.flatMap((abbr) => { const value = id(abbr); return value ? [value] : []; });
  const system = opts.system ?? "parliamentary-republic";
  const government = {
    ...defaultGovernment(),
    system,
    name: opts.governmentName ?? "",
    kind: opts.governmentKind ?? "",
    supportIds: ids(opts.support ?? []),
    posts: opts.posts?.map((p) => post(p.title, p.group ?? "cabinet", id(p.party), p.holder ?? "")) ?? [],
  };
  return {
    ...parliamentExtras(),
    name: opts.name,
    country: opts.country,
    totalSeats: total,
    shape: opts.shape ?? "hemicycle",
    rows: 0,
    seatMode: "manual",
    method: opts.method ?? "dhondt",
    threshold: opts.threshold ?? 0,
    voters: opts.voters ?? 0,
    ...(opts.validVotes === undefined ? {} : { validVotes: opts.validVotes }),
    electorate: opts.electorate ?? 0,
    sortMode: "spectrum",
    parties,
    coalition: parties.filter((p) => gov.has(p.abbreviation)).map((p) => p.id),
    government,
    blocs: (opts.blocs ?? []).map((b) => ({
      id: uid(), name: b.name, color: b.color, ideologies: templateIdeologies(b.ideologies),
      partyIds: ids(b.members), leaderId: id(b.leader ?? b.members[0]),
      roles: Object.fromEntries(ids(b.minors ?? []).map((value) => [value, "minor" as const])),
    })),
    voteSharesReal: rows.length > 0 && rows.every((r) => r[7]?.votes !== undefined),
  };
}

export type TemplateCategory = "modern" | "historical" | "fictional";

export interface Template {
  id: string;
  category: TemplateCategory;
  title: string;
  subtitle: string;
  make: () => Parliament;
}
