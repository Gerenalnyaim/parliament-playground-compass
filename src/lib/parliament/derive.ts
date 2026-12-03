import { partyCompass, partySpectrum, partySpectrumLabel, resolveLabels, spectrumScore } from "./compass";
import { allocateSeats, majorityOf } from "./seats";
import type { CompassLabels, CompassPoint, CorporateGroup, Parliament, Party, SpectrumRange } from "./types";

export interface DerivedParty extends Party {
  /** Seats won in the election (or typed in manually). */
  electedSeats: number;
  /** Union + employer seats held by members affiliated with the party (corporatist chamber only). */
  corporateSeats: number;
  /** Total voting strength: elected + corporate seats. */
  effectiveSeats: number;
  point: CompassPoint;
  score: number;
  spectrum: SpectrumRange;
  spectrumLabel: string;
  inCoalition: boolean;
  blocId: string | null;
}

/** A party, or a bloc of parties, as one coloured group in the chamber. */
export interface SeatUnit {
  id: string;
  kind: "party" | "bloc";
  name: string;
  abbreviation: string;
  color: string;
  ideology: string;
  seats: number;
  score: number;
  partyIds: string[];
  inCoalition: boolean;
}

export interface CorporateSlice {
  partyId: string | null;
  seats: number;
}

export interface DerivedCorporateGroup {
  label: string;
  seats: number;
  slices: CorporateSlice[];
  unaffiliated: number;
}

export interface DerivedParliament {
  parties: DerivedParty[];
  /** Parties in seating order (left → right, or government first for Westminster; grouped by bloc in bloc view). */
  seating: DerivedParty[];
  /** Parties and blocs in seating order (blocs only appear in bloc view). */
  units: SeatUnit[];
  /** Elected seats handed out to parties. */
  allocated: number;
  /** Seats drawn in the elected part of the chamber. */
  chamberSize: number;
  /** Every voting seat, including union and employer seats. */
  votingSeats: number;
  majority: number;
  govSeats: number;
  coalitionSeats: number;
  corporate: { unions: DerivedCorporateGroup; employers: DerivedCorporateGroup } | null;
  labels: CompassLabels;
  viewMode: "parties" | "blocs";
}

/** Clamp a group's affiliations so they never exceed its seat count; order follows `order`. */
export function corporateSlices(group: CorporateGroup, order: string[]): DerivedCorporateGroup {
  const seats = Math.max(0, Math.floor(group.seats));
  let left = seats;
  const slices: CorporateSlice[] = [];
  for (const id of order) {
    const want = Math.max(0, Math.floor(group.affiliations[id] ?? 0));
    const give = Math.min(want, left);
    if (give > 0) {
      slices.push({ partyId: id, seats: give });
      left -= give;
    }
  }
  if (left > 0) slices.push({ partyId: null, seats: left });
  return { label: group.label || "", seats, slices, unaffiliated: left };
}

const weightedScore = (ps: { score: number; effectiveSeats: number }[]) => {
  const w = ps.reduce((s, p) => s + p.effectiveSeats, 0);
  if (!ps.length) return 0;
  return w > 0
    ? ps.reduce((s, p) => s + p.score * p.effectiveSeats, 0) / w
    : ps.reduce((s, p) => s + p.score, 0) / ps.length;
};

export function deriveParliament(parl: Parliament): DerivedParliament {
  const labels = resolveLabels(parl.labels);
  const seatMap =
    parl.seatMode === "votes"
      ? allocateSeats(
          parl.parties.map((p) => ({ id: p.id, votes: p.votes })),
          parl.totalSeats,
          parl.method,
          parl.threshold,
        )
      : Object.fromEntries(parl.parties.map((p) => [p.id, Math.max(0, Math.floor(p.seats))]));

  const coalition = new Set(parl.coalition);
  const blocs = (parl.blocs ?? []).filter((b) => b.partyIds.length > 0);
  const blocOf = new Map<string, string>();
  for (const b of blocs) for (const id of b.partyIds) if (!blocOf.has(id)) blocOf.set(id, b.id);

  let parties: DerivedParty[] = parl.parties.map((p) => {
    const point = partyCompass(p);
    const elected = seatMap[p.id] ?? 0;
    return {
      ...p,
      electedSeats: elected,
      corporateSeats: 0,
      effectiveSeats: elected,
      point,
      score: spectrumScore(point),
      spectrum: partySpectrum(p),
      spectrumLabel: partySpectrumLabel(p, labels),
      inCoalition: coalition.has(p.id),
      blocId: blocOf.get(p.id) ?? null,
    };
  });

  const ordered = [...parties];
  if (parl.sortMode === "spectrum") ordered.sort((a, b) => a.score - b.score);
  else if (parl.sortMode === "seats") ordered.sort((a, b) => b.electedSeats - a.electedSeats);
  const order = ordered.map((p) => p.id);

  // Corporatist chamber: union & employer seats count towards each affiliated party.
  let corporate: DerivedParliament["corporate"] = null;
  if (parl.shape === "corporatist" && parl.corporate) {
    corporate = {
      unions: corporateSlices(parl.corporate.unions, order),
      employers: corporateSlices(parl.corporate.employers, order),
    };
    const extra = new Map<string, number>();
    for (const g of [corporate.unions, corporate.employers])
      for (const s of g.slices) if (s.partyId) extra.set(s.partyId, (extra.get(s.partyId) ?? 0) + s.seats);
    parties = parties.map((p) => {
      const c = extra.get(p.id) ?? 0;
      return { ...p, corporateSeats: c, effectiveSeats: p.electedSeats + c };
    });
  }
  const byId = new Map(parties.map((p) => [p.id, p]));

  const allocated = parties.reduce((s, p) => s + p.electedSeats, 0);
  const chamberSize = Math.max(parl.totalSeats, allocated);
  const corpSeats = corporate ? corporate.unions.seats + corporate.employers.seats : 0;
  const votingSeats = parl.totalSeats + corpSeats;
  const majority = majorityOf(votingSeats);
  const viewMode = parl.viewMode === "blocs" && blocs.length > 0 ? "blocs" : "parties";

  // Seating order of parties with elected seats.
  let seating = order.map((id) => byId.get(id)!).filter((p) => p.electedSeats > 0);
  let units: SeatUnit[] = [];

  const partyUnit = (p: DerivedParty): SeatUnit => ({
    id: p.id,
    kind: "party",
    name: p.name,
    abbreviation: p.abbreviation,
    color: p.color,
    ideology: p.ideologies[0] ?? "",
    seats: p.effectiveSeats,
    score: p.score,
    partyIds: [p.id],
    inCoalition: p.inCoalition,
  });

  if (viewMode === "blocs") {
    const all = order.map((id) => byId.get(id)!);
    const groups: { unit: SeatUnit; members: DerivedParty[] }[] = [];
    const seen = new Set<string>();
    for (const p of all) {
      if (p.blocId) {
        if (seen.has(p.blocId)) continue;
        seen.add(p.blocId);
        const bloc = blocs.find((b) => b.id === p.blocId)!;
        const members = all.filter((x) => x.blocId === bloc.id);
        groups.push({
          members,
          unit: {
            id: bloc.id,
            kind: "bloc",
            name: bloc.name || "Unnamed bloc",
            abbreviation: bloc.name || "Bloc",
            color: bloc.color,
            ideology: bloc.ideologies[0] ?? "",
            seats: members.reduce((s, m) => s + m.effectiveSeats, 0),
            score: weightedScore(members),
            partyIds: members.map((m) => m.id),
            inCoalition: members.some((m) => m.inCoalition),
          },
        });
      } else groups.push({ unit: partyUnit(p), members: [p] });
    }
    if (parl.sortMode === "spectrum") groups.sort((a, b) => a.unit.score - b.unit.score);
    else if (parl.sortMode === "seats") groups.sort((a, b) => b.unit.seats - a.unit.seats);
    units = groups.map((g) => g.unit).filter((u) => u.seats > 0);
    seating = groups.flatMap((g) => g.members).filter((p) => p.electedSeats > 0);
  } else {
    units = order.map((id) => partyUnit(byId.get(id)!)).filter((u) => u.seats > 0);
  }

  let govSeats = 0;
  if (parl.shape === "westminster") {
    let gov = seating.filter((p) => p.inCoalition);
    if (!gov.length) {
      // No government formed: largest party sits on the government benches.
      const largest = [...seating].sort((a, b) => b.electedSeats - a.electedSeats)[0];
      gov = largest ? [largest] : [];
    }
    const govIds = new Set(gov.map((g) => g.id));
    seating = [...gov, ...seating.filter((p) => !govIds.has(p.id))];
    govSeats = gov.reduce((s, p) => s + p.electedSeats, 0);
  }

  // Corporate slices follow the final seating order so colours line up left → right.
  if (corporate) {
    const seatOrder = [...seating.map((p) => p.id), ...order.filter((id) => !seating.some((p) => p.id === id))];
    corporate = {
      unions: corporateSlices(parl.corporate.unions, seatOrder),
      employers: corporateSlices(parl.corporate.employers, seatOrder),
    };
  }

  const coalitionSeats = parties.filter((p) => p.inCoalition).reduce((s, p) => s + p.effectiveSeats, 0);

  return {
    parties,
    seating,
    units,
    allocated,
    chamberSize,
    votingSeats,
    majority,
    govSeats,
    coalitionSeats,
    corporate,
    labels,
    viewMode,
  };
}
