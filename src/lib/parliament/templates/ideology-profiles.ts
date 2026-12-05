import { IDEOLOGY_BY_NAME } from "../ideologies";

/** Related traditions are interpretive descriptors, not claims of official party doctrine. */
const FAMILIES: string[][] = [
  ["Marxism–Leninism", "Communism", "Marxism", "Leninism", "State socialism", "Proletarian internationalism"],
  ["Democratic socialism", "Socialism", "Economic democracy", "Trade unionism", "Social ownership", "Egalitarianism"],
  ["Social democracy", "Welfare state", "Trade unionism", "Keynesianism", "Reformism", "Social justice"],
  ["Green politics", "Environmentalism", "Climate justice", "Animal welfare", "Participatory democracy", "Intergenerational justice"],
  ["Anarchism", "Libertarian socialism", "Direct democracy", "Mutual aid", "Workers' self-management", "Anti-authoritarianism"],
  ["Social liberalism", "Liberalism", "Civil libertarianism", "Liberal democracy", "Constitutionalism", "Reformism"],
  ["Classical liberalism", "Economic liberalism", "Free trade", "Free markets", "Constitutionalism", "Civil libertarianism"],
  ["Christian democracy", "Political Catholicism", "Social market economy", "Subsidiarity", "Communitarianism", "Constitutionalism"],
  ["Conservatism", "Liberal conservatism", "Constitutionalism", "Social conservatism", "Gradualism", "Patriotism"],
  ["National conservatism", "Nationalism", "Social conservatism", "Sovereigntism", "Traditionalism", "Economic nationalism"],
  ["Fascism", "National socialism", "Ultranationalism", "Authoritarianism", "Militarism", "Corporatism"],
  ["Regionalism", "Minority rights", "Localism", "Cultural autonomy", "Decentralization", "Linguistic rights"],
  ["Agrarianism", "Agrarian socialism", "Cooperativism", "Rural development", "Food sovereignty", "Localism"],
  ["Monarchism", "Constitutional monarchism", "Traditionalism", "Dynastic legitimism", "Paternalism", "Conservatism"],
  ["Islamic democracy", "Muslim democracy", "Communitarianism", "Social conservatism", "Religious pluralism", "Welfare state"],
  ["Centrism", "Constitutionalism", "Pragmatism", "Pluralism", "Parliamentarism", "Reformism"],
];

/** Preserve all supplied entries and their order; supplement short template profiles only. */
export function templateIdeologies(names: string[], economic = 0, social = 0): string[] {
  const result = [...new Set(names)];
  const fallback = economic < -6 ? FAMILIES[1] : economic < -2 ? FAMILIES[2] : social > 6 ? FAMILIES[9] : economic > 3 ? FAMILIES[8] : FAMILIES[15];
  const related = FAMILIES.find((family) => result.some((name) => family.slice(0, 2).includes(name))) ?? fallback ?? [];
  for (const name of [...related, ...(FAMILIES[15] ?? [])]) {
    if (result.length >= 5) break;
    if (!result.includes(name) && IDEOLOGY_BY_NAME[name]) result.push(name);
  }
  return result;
}