export type IssueAxis = "economic" | "social";

export interface Issue {
  id: string;
  title: string;
  question: string;
  /** Label at -100 (left / libertarian pole) */
  min: string;
  /** Label at +100 (right / authoritarian pole) */
  max: string;
  axis: IssueAxis;
  weight: number;
}

export const ISSUES: Issue[] = [
  { id: "taxation", title: "Taxation", question: "How high should taxes be?", min: "High & progressive", max: "Low & flat", axis: "economic", weight: 1 },
  { id: "market", title: "Market regulation", question: "Should the state regulate the market?", min: "Heavily regulated", max: "Free market", axis: "economic", weight: 1 },
  { id: "ownership", title: "Ownership", question: "Who should own key industries?", min: "Public ownership", max: "Private ownership", axis: "economic", weight: 1.2 },
  { id: "welfare", title: "Welfare state", question: "How big should the welfare state be?", min: "Extensive", max: "Minimal", axis: "economic", weight: 1 },
  { id: "healthcare", title: "Healthcare", question: "How should healthcare be provided?", min: "Universal & public", max: "Private insurance", axis: "economic", weight: 0.8 },
  { id: "labour", title: "Workers' rights", question: "Unions or employer freedom?", min: "Strong unions", max: "Employer freedom", axis: "economic", weight: 0.8 },
  { id: "trade", title: "Trade", question: "Should trade be protected or free?", min: "Protectionism", max: "Free trade", axis: "economic", weight: 0.5 },
  { id: "environment", title: "Environmentalism", question: "Should we be environmentalist?", min: "Environment first", max: "Industry first", axis: "economic", weight: 0.6 },
  { id: "housing", title: "Housing", question: "Who should provide housing?", min: "Public housing", max: "Private market", axis: "economic", weight: 0.5 },
  { id: "secularism", title: "Religion & state", question: "Should we be secular?", min: "Strictly secular", max: "State religion", axis: "social", weight: 1 },
  { id: "centralization", title: "Power structure", question: "Centralization or decentralization?", min: "Decentralization", max: "Centralization", axis: "social", weight: 1 },
  { id: "liberties", title: "Civil liberties", question: "Privacy or surveillance?", min: "Privacy & liberty", max: "Surveillance & security", axis: "social", weight: 1.2 },
  { id: "values", title: "Social values", question: "Progressive or traditional values?", min: "Progressive", max: "Traditional", axis: "social", weight: 1 },
  { id: "immigration", title: "Immigration", question: "How open should borders be?", min: "Open", max: "Restrictive", axis: "social", weight: 0.9 },
  { id: "justice", title: "Criminal justice", question: "Rehabilitation or punishment?", min: "Rehabilitation", max: "Tough on crime", axis: "social", weight: 0.8 },
  { id: "military", title: "Military", question: "How strong should the military be?", min: "Pacifism", max: "Militarism", axis: "social", weight: 0.7 },
  { id: "speech", title: "Free speech", question: "Should speech be regulated?", min: "Absolute free speech", max: "Regulated speech", axis: "social", weight: 0.8 },
  { id: "nationalism", title: "Nation & world", question: "Internationalism or nationalism?", min: "Internationalist", max: "Nationalist", axis: "social", weight: 0.8 },
  { id: "democracy", title: "Democracy", question: "Direct democracy or strong executive?", min: "Direct democracy", max: "Strong executive", axis: "social", weight: 0.9 },
  { id: "drugs", title: "Drug policy", question: "Legalize or prohibit drugs?", min: "Legalize", max: "Prohibit", axis: "social", weight: 0.5 },
  { id: "monarchy", title: "Head of state", question: "Republic or monarchy?", min: "Republic", max: "Monarchy", axis: "social", weight: 0.4 },
];

export const ISSUE_BY_ID = Object.fromEntries(ISSUES.map((i) => [i.id, i])) as Record<string, Issue>;

/** Fill every issue from an economic and social stance (-100..100), with optional overrides. */
export function profile(
  economic: number,
  social: number,
  overrides: Record<string, number> = {},
): Record<string, number> {
  const out: Record<string, number> = {};
  for (const issue of ISSUES) {
    out[issue.id] = issue.axis === "economic" ? economic : social;
  }
  return { ...out, ...overrides };
}
