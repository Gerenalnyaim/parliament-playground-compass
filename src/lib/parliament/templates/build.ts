import { profile } from "../issues";
import { makeParty, parliamentExtras } from "../presets";
import type { AllocationMethod, ChamberShape, Parliament, Party } from "../types";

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
  electorate?: number;
  /** What to do with seats not covered by the rows. */
  remainder?: "others" | "vacant";
  /** Abbreviations of governing parties. */
  government?: string[];
}

export const OTHERS_COLOR = "#9a9a9a";

export function buildChamber(opts: ChamberOptions, rows: Row[]): Parliament {
  const listed = rows.reduce((s, r) => s + r[3], 0);
  const total = Math.max(opts.totalSeats ?? listed, listed);
  const all: Row[] =
    total > listed && opts.remainder !== "vacant"
      ? [...rows, ["Others & independents", "OTH", OTHERS_COLOR, total - listed, 0, 0, []]]
      : rows;

  const parties = all.map(([name, abbreviation, color, seats, e, s, ideologies = [], extra = {}]) => {
    const { overrides, ...rest } = extra;
    return makeParty({
      name,
      abbreviation,
      color,
      seats,
      ideologies,
      votes: Math.round((seats / total) * 1000) / 10,
      positions: profile(Math.round(e * 10), Math.round(s * 10), overrides),
      ...rest,
    });
  });

  const gov = new Set(opts.government ?? []);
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
    electorate: opts.electorate ?? 0,
    sortMode: "spectrum",
    parties,
    coalition: parties.filter((p) => gov.has(p.abbreviation)).map((p) => p.id),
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
