import type { AllocationMethod } from "./types";

export interface VoteEntry {
  id: string;
  votes: number;
}

export const METHOD_LABELS: Record<AllocationMethod, string> = {
  dhondt: "D'Hondt",
  "sainte-lague": "Sainte-Laguë",
  "sainte-lague-modified": "Modified Sainte-Laguë (1.2)",
  hare: "Largest remainder (Hare)",
};

function divisor(method: AllocationMethod, k: number) {
  if (method === "dhondt") return k + 1;
  if (method === "sainte-lague-modified" && k === 0) return 1.2;
  return 2 * k + 1;
}

/** Proportional seat allocation with an electoral threshold (percent of all votes). */
export function allocateSeats(
  parties: VoteEntry[],
  seats: number,
  method: AllocationMethod,
  threshold = 0,
): Record<string, number> {
  const result: Record<string, number> = Object.fromEntries(parties.map((p) => [p.id, 0]));
  const total = parties.reduce((s, p) => s + Math.max(0, p.votes), 0);
  if (total <= 0 || seats <= 0) return result;

  const eligible = parties.filter((p) => p.votes > 0 && (p.votes / total) * 100 >= threshold);
  if (!eligible.length) return result;

  if (method === "hare") {
    const eligibleTotal = eligible.reduce((s, p) => s + p.votes, 0);
    const quota = eligibleTotal / seats;
    let given = 0;
    const rema = eligible.map((p, idx) => {
      const exact = p.votes / quota;
      const base = Math.floor(exact);
      result[p.id] = base;
      given += base;
      return { id: p.id, rem: exact - base, votes: p.votes, idx };
    });
    rema.sort((a, b) => b.rem - a.rem || b.votes - a.votes || a.idx - b.idx);
    for (let i = 0; given < seats; i = (i + 1) % rema.length) {
      const r = rema[i];
      if (!r) break;
      result[r.id] = (result[r.id] ?? 0) + 1;
      given++;
    }
    return result;
  }

  for (let s = 0; s < seats; s++) {
    let best: VoteEntry | null = null;
    let bestQ = -1;
    for (const p of eligible) {
      const q = p.votes / divisor(method, result[p.id] ?? 0);
      if (q > bestQ || (q === bestQ && best && p.votes > best.votes)) {
        best = p;
        bestQ = q;
      }
    }
    if (best) result[best.id] = (result[best.id] ?? 0) + 1;
  }
  return result;
}

/** Scale existing seat counts to fit a new chamber size (largest remainder). */
export function scaleSeats(entries: VoteEntry[], seats: number) {
  return allocateSeats(entries, seats, "hare", 0);
}

export function majorityOf(totalSeats: number) {
  return Math.floor(totalSeats / 2) + 1;
}

/** Laakso–Taagepera effective number of parties. */
export function effectiveParties(seatCounts: number[]) {
  const total = seatCounts.reduce((a, b) => a + b, 0);
  if (!total) return 0;
  const sum = seatCounts.reduce((a, s) => a + (s / total) ** 2, 0);
  return sum ? 1 / sum : 0;
}

/** Gallagher least-squares disproportionality index. */
export function gallagherIndex(pairs: { votePct: number; seatPct: number }[]) {
  const sum = pairs.reduce((a, p) => a + (p.votePct - p.seatPct) ** 2, 0);
  return Math.sqrt(sum / 2);
}
