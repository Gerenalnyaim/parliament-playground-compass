export interface Ideology {
  name: string;
  group: IdeologyGroup;
  /** Approximate economic position, -10..10 */
  e: number;
  /** Approximate social position, -10 (libertarian)..10 (authoritarian) */
  s: number;
}

export type IdeologyGroup =
  | "Socialist & Communist"
  | "Social democratic & Progressive"
  | "Green"
  | "Liberal & Centrist"
  | "Conservative & Christian"
  | "Libertarian"
  | "Nationalist & Populist"
  | "Regional & Identity"
  | "Religious"
  | "Historical & Regional variants"
  | "Single-issue & Other";

const I = (group: IdeologyGroup, list: [string, number, number][]): Ideology[] =>
  list.map(([name, e, s]) => ({ name, group, e, s }));

export const IDEOLOGIES: Ideology[] = [
  ...I("Socialist & Communist", [
    ["Communism", -9.5, 3],
    ["Marxism", -9, 2],
    ["Marxism–Leninism", -9.5, 7],
    ["Trotskyism", -9.5, 3],
    ["Maoism", -9.5, 8],
    ["Eurocommunism", -7.5, -1],
    ["Socialism", -7.5, 0],
    ["Democratic socialism", -6.5, -2.5],
    ["Revolutionary socialism", -9, 2],
    ["Market socialism", -5, -2],
    ["Eco-socialism", -7.5, -4],
    ["Libertarian socialism", -8, -8],
    ["Anarchism", -7, -10],
    ["Anarcho-communism", -9, -9.5],
    ["Anarcho-syndicalism", -8.5, -9],
    ["Syndicalism", -8, -5],
    ["Mutualism", -5, -8],
    ["Council communism", -9, -6],
    ["Left communism", -9.5, -3],
    ["Agrarian socialism", -7, 0],
    ["Christian socialism", -5, 2],
    ["Feminism (socialist)", -7, -5],
  ]),
  ...I("Social democratic & Progressive", [
    ["Social democracy", -4.5, -1.5],
    ["Progressivism", -4, -5],
    ["Third Way", -1.5, -1],
    ["Labourism", -5, 0.5],
    ["Left-wing populism", -6, 0],
    ["Keynesianism", -3, 0],
    ["Feminism", -3, -5],
    ["Intersectionality", -5, -5],
    ["Social justice", -5, -3],
    ["Cooperativism", -5, -3],
    ["Nordic model", -3.5, -1.5],
  ]),
  ...I("Green", [
    ["Green politics", -4, -5],
    ["Environmentalism", -3, -3],
    ["Eco-feminism", -5, -6],
    ["Green liberalism", 0, -5],
    ["Green conservatism", 2, 2],
    ["Degrowth", -6, -4],
    ["Animal rights", -3, -4],
    ["Deep ecology", -5, -2],
  ]),
  ...I("Liberal & Centrist", [
    ["Liberalism", 2, -4],
    ["Social liberalism", -1, -4.5],
    ["Classical liberalism", 6, -5],
    ["Neoliberalism", 6.5, 0],
    ["Ordoliberalism", 4, 0],
    ["Conservative liberalism", 4, 1],
    ["Centrism", 0, 0],
    ["Radical centrism", 0, -1],
    ["Liberal democracy", 1, -2],
    ["Pro-Europeanism", 0.5, -2],
    ["European federalism", 0, -1],
    ["Federalism", 0.5, -3],
    ["Technocracy", 0, 5],
    ["Big tent", 0, 0],
    ["Reformism", -1, -1],
    ["Georgism", 1, -4],
    ["Atlanticism", 2, 3],
    ["Globalism", 3, 0],
  ]),
  ...I("Conservative & Christian", [
    ["Conservatism", 5, 5],
    ["Liberal conservatism", 5, 2],
    ["Fiscal conservatism", 7, 2],
    ["Social conservatism", 3, 7],
    ["One-nation conservatism", 2, 4],
    ["Paternalistic conservatism", 1, 5],
    ["Neoconservatism", 6, 6],
    ["Paleoconservatism", 5, 7.5],
    ["National conservatism", 4, 7.5],
    ["Christian democracy", 2, 4],
    ["Traditionalism", 3, 8],
    ["Monarchism", 4, 7],
    ["Distributism", -1, 5],
    ["Agrarianism", 1, 3],
    ["Gaullism", 2, 5],
    ["Thatcherism", 8, 5],
    ["Reaganism", 7.5, 5],
  ]),
  ...I("Libertarian", [
    ["Libertarianism", 8, -7],
    ["Right-libertarianism", 8.5, -7],
    ["Left-libertarianism", -5, -8],
    ["Minarchism", 9, -8],
    ["Anarcho-capitalism", 10, -10],
    ["Objectivism", 9.5, -6],
    ["Civil libertarianism", 0, -8],
    ["Pirate politics", -1, -8],
  ]),
  ...I("Nationalist & Populist", [
    ["Nationalism", 2, 7],
    ["Civic nationalism", 1, 3],
    ["Right-wing populism", 3, 7],
    ["Populism", 0, 3],
    ["Euroscepticism", 2, 5],
    ["Sovereigntism", 2, 6],
    ["Anti-immigration", 3, 8],
    ["Anti-globalization", -3, 4],
    ["Protectionism", -2, 4],
    ["Ultranationalism", 3, 9.5],
    ["Fascism", 2, 10],
    ["Neo-fascism", 3, 9.5],
    ["National socialism", 0, 10],
    ["Authoritarianism", 2, 9],
    ["Militarism", 3, 9],
    ["Corporatism", 0, 7],
    ["Isolationism", 3, 5],
  ]),
  ...I("Regional & Identity", [
    ["Regionalism", 0, -3],
    ["Separatism", 0, 2],
    ["Independentism", -1, 0],
    ["Localism", 0, -5],
    ["Minority rights", -2, -5],
    ["Indigenism", -4, -2],
    ["Pan-Africanism", -4, 2],
    ["Pan-Arabism", -2, 6],
    ["Pan-Slavism", 0, 6],
    ["Pan-Americanism", 0, 1],
    ["Zionism", 2, 4],
    ["Irredentism", 2, 8],
  ]),
  ...I("Religious", [
    ["Christian right", 5, 8],
    ["Christian left", -4, 0],
    ["Islamism", 0, 9],
    ["Islamic democracy", 1, 5],
    ["Religious Zionism", 3, 8],
    ["Buddhist socialism", -5, 0],
    ["Hindu nationalism", 3, 8.5],
    ["Theocracy", 2, 10],
    ["Secularism", 0, -4],
    ["Laïcité", 0, -2],
  ]),
  ...I("Historical & Regional variants", [
    ["Bolivarianism", -7, 5],
    ["Chavismo", -7.5, 6],
    ["Peronism", -3, 4],
    ["Kirchnerism", -5, 2],
    ["Kemalism", -1, 6],
    ["Nasserism", -5, 6],
    ["Ba'athism", -5, 8.5],
    ["Sandinismo", -7, 3],
    ["Titoism", -7, 4],
    ["Juche", -9, 10],
    ["Castroism", -9, 8],
    ["Fujimorism", 5, 7],
    ["Putinism", 3, 9],
    ["Orbánism", 2, 8],
    ["Bonapartism", 2, 8],
    ["Jacksonian democracy", 3, 2],
  ]),
  ...I("Single-issue & Other", [
    ["Direct democracy", 0, -6],
    ["E-democracy", 0, -5],
    ["Anti-corruption", 0, 0],
    ["Pensioners' interests", -3, 2],
    ["Youth politics", -2, -4],
    ["Pacifism", -3, -6],
    ["Republicanism", 0, -2],
    ["Transhumanism", 1, -4],
    ["Animal welfare", -2, -3],
    ["Farmers' interests", 1, 3],
    ["Satire / Joke party", 0, 0],
    ["Universal basic income", -5, -4],
    ["Monetarism", 7, 2],
    ["Developmentalism", -1, 4],
    ["Communitarianism", -2, 3],
    ["Humanism", -1, -4],
  ]),
];

export const IDEOLOGY_GROUPS: IdeologyGroup[] = Array.from(new Set(IDEOLOGIES.map((i) => i.group)));

export const IDEOLOGY_BY_NAME = Object.fromEntries(IDEOLOGIES.map((i) => [i.name, i])) as Record<
  string,
  Ideology
>;
