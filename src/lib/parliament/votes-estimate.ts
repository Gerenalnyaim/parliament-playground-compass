import type { Parliament } from "./types";

/**
 * Rough number of votes a party received. With vote-based seats we use vote shares;
 * with hand-typed seats the vote shares are often placeholders, so we use seat shares.
 */
export function approxVotes(
  parl: Pick<Parliament, "voters" | "seatMode" | "parties"> & { voteSharesReal?: boolean; validVotes?: number },
  party: { id: string; votes: number; electedSeats: number },
  derived: { parties: { electedSeats: number }[] },
): number {
  if (parl.voters <= 0) return 0;
  if (parl.voteSharesReal) {
    // Official percentages are not renormalized over just the parties that won seats.
    return Math.round((party.votes / 100) * (parl.validVotes ?? parl.voters));
  }
  if (parl.seatMode === "votes") {
    const total = parl.parties.reduce((s, p) => s + p.votes, 0);
    return total > 0 ? Math.round((party.votes / total) * parl.voters) : 0;
  }
  const seats = derived.parties.reduce((s, p) => s + p.electedSeats, 0);
  return seats > 0 ? Math.round((party.electedSeats / seats) * parl.voters) : 0;
}
