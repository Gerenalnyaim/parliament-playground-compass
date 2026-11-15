export type VoteChoice = "yes" | "no" | "abstain";
export type PassRule = "simple" | "absolute" | "two-thirds";

export const PASS_RULE_LABELS: Record<PassRule, string> = {
  simple: "Simple majority of votes cast",
  absolute: "Absolute majority of all seats",
  "two-thirds": "Two-thirds of votes cast",
};

/**
 * A party supports a bill if the proposal is closer to its position than the status quo.
 * When the difference is within `tolerance`, it abstains.
 */
export function partyVote(
  position: number,
  proposal: number,
  statusQuo: number,
  tolerance = 12,
): VoteChoice {
  const dP = Math.abs(position - proposal);
  const dQ = Math.abs(position - statusQuo);
  if (Math.abs(dP - dQ) < tolerance) return "abstain";
  return dP < dQ ? "yes" : "no";
}

export function billPasses(
  tally: { yes: number; no: number; abstain: number },
  totalSeats: number,
  rule: PassRule,
) {
  const cast = tally.yes + tally.no;
  if (rule === "absolute") return tally.yes >= Math.floor(totalSeats / 2) + 1;
  if (rule === "two-thirds") return cast > 0 && tally.yes * 3 >= cast * 2;
  return tally.yes > tally.no;
}
