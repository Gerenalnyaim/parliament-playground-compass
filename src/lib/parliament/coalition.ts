import { compassDistance } from "./compass";
import type { CompassPoint } from "./types";

export interface CoalitionMember {
  id: string;
  seats: number;
  point: CompassPoint;
}

/** Average pairwise compass distance (0 = identical, ~28 = opposite corners). */
export function ideologicalSpread(members: CoalitionMember[]) {
  if (members.length < 2) return 0;
  let sum = 0,
    n = 0;
  for (let i = 0; i < members.length; i++)
    for (let j = i + 1; j < members.length; j++) {
      sum += compassDistance(members[i].point, members[j].point);
      n++;
    }
  return sum / n;
}

/** 0–100, higher = more ideologically compatible. */
export function compatibility(members: CoalitionMember[]) {
  return Math.round(Math.max(0, 100 - ideologicalSpread(members) * 5));
}

/** Minimal winning coalitions: every member is needed for the majority. */
export function minimalWinningCoalitions(members: CoalitionMember[], majority: number, limit = 6) {
  const pool = [...members].filter((m) => m.seats > 0).sort((a, b) => b.seats - a.seats).slice(0, 14);
  const results: { ids: string[]; seats: number; spread: number }[] = [];
  const total = 1 << pool.length;
  for (let mask = 1; mask < total; mask++) {
    let seats = 0;
    let smallest = Infinity;
    const chosen: CoalitionMember[] = [];
    for (let i = 0; i < pool.length; i++)
      if (mask & (1 << i)) {
        seats += pool[i].seats;
        smallest = Math.min(smallest, pool[i].seats);
        chosen.push(pool[i]);
      }
    if (seats < majority || seats - smallest >= majority) continue;
    results.push({ ids: chosen.map((c) => c.id), seats, spread: ideologicalSpread(chosen) });
  }
  results.sort((a, b) => a.spread - b.spread || a.ids.length - b.ids.length || b.seats - a.seats);
  return results.slice(0, limit);
}
