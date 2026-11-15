import { partyCompass, partySpectrum, partySpectrumLabel, spectrumScore } from "./compass";
import { allocateSeats, majorityOf } from "./seats";
import type { CompassPoint, Parliament, Party, SpectrumRange } from "./types";

export interface DerivedParty extends Party {
  effectiveSeats: number;
  point: CompassPoint;
  score: number;
  spectrum: SpectrumRange;
  spectrumLabel: string;
  inCoalition: boolean;
}

export interface DerivedParliament {
  parties: DerivedParty[];
  /** Parties in seating order (left → right, or government first for Westminster). */
  seating: DerivedParty[];
  allocated: number;
  chamberSize: number;
  majority: number;
  govSeats: number;
  coalitionSeats: number;
}

export function deriveParliament(parl: Parliament): DerivedParliament {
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
  const parties: DerivedParty[] = parl.parties.map((p) => {
    const point = partyCompass(p);
    return {
      ...p,
      effectiveSeats: seatMap[p.id] ?? 0,
      point,
      score: spectrumScore(point),
      spectrum: partySpectrum(p),
      spectrumLabel: partySpectrumLabel(p),
      inCoalition: coalition.has(p.id),
    };
  });

  const allocated = parties.reduce((s, p) => s + p.effectiveSeats, 0);
  const chamberSize = Math.max(parl.totalSeats, allocated);
  const majority = majorityOf(parl.totalSeats);

  const ordered = [...parties];
  if (parl.sortMode === "spectrum") ordered.sort((a, b) => a.score - b.score);
  else if (parl.sortMode === "seats") ordered.sort((a, b) => b.effectiveSeats - a.effectiveSeats);

  let seating = ordered.filter((p) => p.effectiveSeats > 0);
  let govSeats = 0;
  if (parl.shape === "westminster") {
    let gov = seating.filter((p) => p.inCoalition);
    if (!gov.length) {
      // No government formed: largest party sits on the government benches.
      const largest = [...seating].sort((a, b) => b.effectiveSeats - a.effectiveSeats)[0];
      gov = largest ? [largest] : [];
    }
    const govIds = new Set(gov.map((g) => g.id));
    seating = [...gov, ...seating.filter((p) => !govIds.has(p.id))];
    govSeats = gov.reduce((s, p) => s + p.effectiveSeats, 0);
  }

  const coalitionSeats = parties.filter((p) => p.inCoalition).reduce((s, p) => s + p.effectiveSeats, 0);

  return { parties, seating, allocated, chamberSize, majority, govSeats, coalitionSeats };
}
