import { buildGovernment, post } from "../government";
import { uid } from "../names";
import type { Parliament, PostGroup } from "../types";
import { templateIdeologies } from "./ideology-profiles";

type Office = [title: string, holder: string, party?: string | undefined, group?: PostGroup];
interface Details {
  system: string;
  name: string;
  cabinet?: string[];
  support?: string[];
  offices: Office[];
  voters?: number;
  electorate?: number;
  validVotes?: number;
  shares?: Record<string, number>;
}

/** Historical snapshots, not the government in office at the time a template is opened. */
const DETAILS: Record<string, Details> = {
  "se-2022": { system: "constitutional-monarchy", name: "Kristersson cabinet · 18 October 2022", cabinet: ["M", "KD", "L"], support: ["SD"], voters: 6_547_801, electorate: 7_775_390,
    offices: [["Monarch", "Carl XVI Gustaf", undefined, "head"], ["Prime Minister", "Ulf Kristersson", "M", "head"], ["Deputy Prime Minister", "Ebba Busch", "KD", "head"], ["Minister of Finance", "Elisabeth Svantesson", "M"], ["Minister of Foreign Affairs", "Tobias Billström", "M"], ["Minister of Defence", "Pål Jonson", "M"], ["Minister of Education", "Mats Persson", "L"], ["Minister of Climate and the Environment", "Romina Pourmokhtari", "L"], ["Minister of Health Care", "Acko Ankarberg Johansson", "KD"]] },
  "de-2025": { system: "federal-republic", name: "Merz cabinet · 6 May 2025", cabinet: ["CDU", "CSU", "SPD"], voters: 49_928_653, electorate: 60_510_631, validVotes: 49_649_512,
    shares: { CDU: 22.6, CSU: 6, SPD: 16.4, Grüne: 11.6, AfD: 20.8, Linke: 8.8, SSW: 0.2 },
    offices: [["President", "Frank-Walter Steinmeier", undefined, "head"], ["Chancellor", "Friedrich Merz", "CDU", "head"], ["Vice-Chancellor", "Lars Klingbeil", "SPD", "head"], ["Minister of Finance", "Lars Klingbeil", "SPD"], ["Minister of Foreign Affairs", "Johann Wadephul", "CDU"], ["Minister of Defence", "Boris Pistorius", "SPD"], ["Minister of the Interior", "Alexander Dobrindt", "CSU"]] },
  "uk-2024": { system: "constitutional-monarchy", name: "Starmer ministry · 5 July 2024", cabinet: ["Lab"], voters: 28_925_593, electorate: 48_224_212, validVotes: 28_809_340,
    shares: { Lab: 33.7, Con: 23.7, LD: 12.2, SNP: 2.5, SF: 0.7, Ref: 14.3, DUP: 0.6, Grn: 6.4, PC: 0.7, SDLP: 0.3, APNI: 0.4, UUP: 0.3, TUV: 0.2, Ind: 2, Spk: 0.1 },
    offices: [["Monarch", "Charles III", undefined, "head"], ["Prime Minister", "Keir Starmer", "Lab", "head"], ["Deputy Prime Minister", "Angela Rayner", "Lab", "head"], ["Chancellor of the Exchequer", "Rachel Reeves", "Lab"], ["Foreign Secretary", "David Lammy", "Lab"], ["Home Secretary", "Yvette Cooper", "Lab"], ["Defence Secretary", "John Healey", "Lab"], ["Health Secretary", "Wes Streeting", "Lab"], ["Education Secretary", "Bridget Phillipson", "Lab"]] },
  "us-house-2024": { system: "presidential-republic", name: "Second Trump administration · 20 January 2025", cabinet: ["GOP"], offices: [["President", "Donald Trump", "GOP", "head"], ["Vice-President", "JD Vance", "GOP", "head"], ["Secretary of State", "Marco Rubio", "GOP"], ["Secretary of the Treasury", "Scott Bessent", "GOP"]] },
  "us-senate-2025": { system: "presidential-republic", name: "Second Trump administration · 20 January 2025", cabinet: ["GOP"], offices: [["President", "Donald Trump", "GOP", "head"], ["Vice-President", "JD Vance", "GOP", "head"]] },
  "fr-2024": { system: "semi-presidential-republic", name: "Attal caretaker government · July 2024", cabinet: ["ENS"], offices: [["President", "Emmanuel Macron", "ENS", "head"], ["Prime Minister", "Gabriel Attal", "ENS", "head"]] },
  "es-2023": { system: "constitutional-monarchy", name: "Third Sánchez government · November 2023", cabinet: ["PSOE", "Sumar"], support: ["ERC", "Junts", "Bildu", "PNV", "BNG", "CC"], offices: [["Monarch", "Felipe VI", undefined, "head"], ["Prime Minister", "Pedro Sánchez", "PSOE", "head"], ["Second Deputy Prime Minister", "Yolanda Díaz", "Sumar", "head"]] },
  "it-2022": { system: "parliamentary-republic", name: "Meloni cabinet · October 2022", offices: [["President", "Sergio Mattarella", undefined, "head"], ["Prime Minister", "Giorgia Meloni", "FdI", "head"], ["Deputy Prime Minister", "Antonio Tajani", "FI", "head"], ["Deputy Prime Minister", "Matteo Salvini", "Lega", "head"]] },
  "nl-2023": { system: "constitutional-monarchy", name: "Schoof cabinet · July 2024", offices: [["Monarch", "Willem-Alexander", undefined, "head"], ["Prime Minister", "Dick Schoof", undefined, "head"], ["Minister of Finance", "Eelco Heinen", "VVD"], ["Minister of Foreign Affairs", "Caspar Veldkamp", "NSC"]] },
  "be-2024": { system: "constitutional-monarchy", name: "De Wever government · February 2025", offices: [["Monarch", "Philippe", undefined, "head"], ["Prime Minister", "Bart De Wever", "N-VA", "head"]] },
  "pl-2023": { system: "parliamentary-republic", name: "Third Tusk government · December 2023", offices: [["President", "Andrzej Duda", undefined, "head"], ["Prime Minister", "Donald Tusk", "KO", "head"]] },
  "hu-2022": { system: "parliamentary-republic", name: "Fifth Orbán government · May 2022", offices: [["President", "Katalin Novák", undefined, "head"], ["Prime Minister", "Viktor Orbán", "Fidesz", "head"]] },
  "dk-2022": { system: "constitutional-monarchy", name: "Second Frederiksen government · December 2022", offices: [["Monarch", "Margrethe II", undefined, "head"], ["Prime Minister", "Mette Frederiksen", "S", "head"], ["Minister of Foreign Affairs", "Lars Løkke Rasmussen", "M"]] },
  "fi-2023": { system: "parliamentary-republic", name: "Orpo cabinet · June 2023", offices: [["President", "Sauli Niinistö", undefined, "head"], ["Prime Minister", "Petteri Orpo", "KOK", "head"], ["Minister of Finance", "Riikka Purra", "PS"]] },
  "no-2021": { system: "constitutional-monarchy", name: "Støre cabinet · October 2021", support: ["SV"], offices: [["Monarch", "Harald V", undefined, "head"], ["Prime Minister", "Jonas Gahr Støre", "Ap", "head"], ["Minister of Finance", "Trygve Slagsvold Vedum", "Sp"]] },
  "is-2024": { system: "parliamentary-republic", name: "Stocker government · March 2025", offices: [["President", "Alexander Van der Bellen", undefined, "head"], ["Chancellor", "Christian Stocker", "ÖVP", "head"]] },
  "ch-2023": { system: "directorial-republic", name: "Swiss Federal Council · December 2023", cabinet: ["SVP", "SP", "FDP", "Mitte"], offices: [["Federal Councillor", "Viola Amherd", "Mitte", "head"], ["Federal Councillor", "Karin Keller-Sutter", "FDP", "head"], ["Federal Councillor", "Ignazio Cassis", "FDP", "head"], ["Federal Councillor", "Guy Parmelin", "SVP", "head"], ["Federal Councillor", "Albert Rösti", "SVP", "head"], ["Federal Councillor", "Elisabeth Baume-Schneider", "SP", "head"], ["Federal Councillor", "Beat Jans", "SP", "head"]] },
  "pt-2025": { system: "semi-presidential-republic", name: "Second Montenegro government · June 2025", offices: [["President", "Marcelo Rebelo de Sousa", undefined, "head"], ["Prime Minister", "Luís Montenegro", "AD", "head"]] },
  "gr-2023": { system: "parliamentary-republic", name: "Second Mitsotakis government · June 2023", offices: [["President", "Katerina Sakellaropoulou", undefined, "head"], ["Prime Minister", "Kyriakos Mitsotakis", "ND", "head"]] },
  "ie-2024": { system: "parliamentary-republic", name: "Martin government · January 2025", offices: [["President", "Michael D. Higgins", undefined, "head"], ["Taoiseach", "Micheál Martin", "FF", "head"], ["Tánaiste", "Simon Harris", "FG", "head"]] },
  "ca-2025": { system: "constitutional-monarchy", name: "Carney ministry · May 2025", offices: [["Monarch", "Charles III", undefined, "head"], ["Prime Minister", "Mark Carney", "Lib", "head"]] },
  "au-2022": { system: "constitutional-monarchy", name: "First Albanese ministry · June 2022", offices: [["Monarch", "Elizabeth II", undefined, "head"], ["Prime Minister", "Anthony Albanese", "ALP", "head"]] },
  "nz-2023": { system: "constitutional-monarchy", name: "Luxon ministry · November 2023", offices: [["Monarch", "Charles III", undefined, "head"], ["Prime Minister", "Christopher Luxon", "NAT", "head"], ["Deputy Prime Minister", "Winston Peters", "NZF", "head"], ["Minister of Finance", "Nicola Willis", "NAT"]] },
  "jp-2024": { system: "constitutional-monarchy", name: "Second Ishiba cabinet · November 2024", offices: [["Emperor", "Naruhito", undefined, "head"], ["Prime Minister", "Shigeru Ishiba", "LDP", "head"]] },
  "kr-2024": { system: "presidential-republic", name: "Yoon administration · April 2024", cabinet: ["PPP"], offices: [["President", "Yoon Suk Yeol", "PPP", "head"], ["Prime Minister", "Han Duck-soo", undefined, "head"]] },
  "tw-2024": { system: "semi-presidential-republic", name: "Lai administration · May 2024", cabinet: ["DPP"], offices: [["President", "Lai Ching-te", "DPP", "head"], ["Vice-President", "Hsiao Bi-khim", "DPP", "head"], ["Premier", "Cho Jung-tai", "DPP", "head"]] },
  "in-2024": { system: "parliamentary-republic", name: "Third Modi ministry · June 2024", offices: [["President", "Droupadi Murmu", undefined, "head"], ["Prime Minister", "Narendra Modi", "BJP", "head"], ["Minister of Home Affairs", "Amit Shah", "BJP"], ["Minister of Defence", "Rajnath Singh", "BJP"], ["Minister of Finance", "Nirmala Sitharaman", "BJP"], ["Minister of Civil Aviation", "Kinjarapu Ram Mohan Naidu", "TDP"]] },
  "il-2022": { system: "parliamentary-republic", name: "Sixth Netanyahu government · December 2022", offices: [["President", "Isaac Herzog", undefined, "head"], ["Prime Minister", "Benjamin Netanyahu", "Likud", "head"]] },
  "tr-2023": { system: "presidential-republic", name: "Fifth Erdoğan cabinet · June 2023", cabinet: ["AKP"], support: ["MHP"], offices: [["President", "Recep Tayyip Erdoğan", "AKP", "head"], ["Vice-President", "Cevdet Yılmaz", "AKP", "head"]] },
  "za-2024": { system: "parliamentary-republic", name: "Third Ramaphosa cabinet · June 2024", cabinet: ["ANC", "DA", "IFP", "PA", "FF+", "UDM", "RISE", "AJ", "PAC", "GOOD"], offices: [["President", "Cyril Ramaphosa", "ANC", "head"], ["Deputy President", "Paul Mashatile", "ANC", "head"], ["Minister of Agriculture", "John Steenhuisen", "DA"], ["Minister of Home Affairs", "Leon Schreiber", "DA"], ["Minister of Finance", "Enoch Godongwana", "ANC"], ["Minister of Sports, Arts and Culture", "Gayton McKenzie", "PA"]] },
  "ru-2021": { system: "semi-presidential-republic", name: "Mishustin government · September 2021", voters: 56_329_690, electorate: 109_204_662, validVotes: 56_329_690, shares: { UR:49.82, CPRF:18.93, SRZP:7.46, LDPR:7.55, NP:5.32, Rodina:0.80, Growth:0.52, CP:0.15, Ind:0 }, offices: [["President", "Vladimir Putin", undefined, "head"], ["Prime Minister", "Mikhail Mishustin", undefined, "head"]] },
  "cn-2023": { system: "one-party-socialist-state", name: "PRC leadership · March 2023", offices: [["General Secretary", "Xi Jinping", "CCP", "head"], ["President", "Xi Jinping", "CCP", "head"], ["Premier", "Li Qiang", "CCP", "head"]] },
  "ua-2019": { system: "semi-presidential-republic", name: "Honcharuk government · August 2019", offices: [["President", "Volodymyr Zelenskyy", "SN", "head"], ["Prime Minister", "Oleksiy Honcharuk", undefined, "head"]] },
  "de-1919": { system: "parliamentary-republic", name: "Scheidemann cabinet · February 1919", voters:30_538_236, electorate:36_766_500, validVotes:30_413_284, offices: [["President", "Friedrich Ebert", "SPD", "head"], ["Minister-President", "Philipp Scheidemann", "SPD", "head"]] },
  "de-1932-jul": { system: "semi-presidential-republic", name: "Papen presidential cabinet · July 1932", voters:37_162_081, electorate:44_211_216, validVotes:36_882_354, cabinet: [], offices: [["President", "Paul von Hindenburg", undefined, "head"], ["Chancellor", "Franz von Papen", undefined, "head"]] },
  "de-1932-nov": { system: "semi-presidential-republic", name: "Papen presidential cabinet · November 1932", voters:35_758_259, electorate:44_374_085, validVotes:35_470_788, cabinet: [], offices: [["President", "Paul von Hindenburg", undefined, "head"], ["Chancellor", "Franz von Papen", undefined, "head"]] },
  "uk-1945": { system: "constitutional-monarchy", name: "Attlee ministry · July 1945", offices: [["Monarch", "George VI", undefined, "head"], ["Prime Minister", "Clement Attlee", "Lab", "head"]] },
  "uk-1983": { system: "constitutional-monarchy", name: "Second Thatcher ministry · June 1983", offices: [["Monarch", "Elizabeth II", undefined, "head"], ["Prime Minister", "Margaret Thatcher", "Con", "head"]] },
  "cl-1973": { system: "presidential-republic", name: "Allende government · March 1973", offices: [["President", "Salvador Allende", "PS", "head"]] },
  "fictional-sordland-1953": { system: "presidential-republic", name: "Rayne administration · 1954 opening scenario", offices: [["President", "Anton Rayne", "USP", "head"], ["Vice-President", "Petr Vectern", "USP", "head"], ["Minister of the Interior", "Lileas Graf", "USP"], ["Minister of Defence", "Iosef Lancea"], ["Minister of Economy", "Symon Holl"], ["Minister of Foreign Affairs", "Deivid Wisci", "USP"], ["Minister of Justice", "Nia Morgna", "USP"], ["Minister of Education", "Ciara Walda", "USP"]] },
  "fictional-rizia-1950": { system: "absolute-monarchy", name: "House Toras · 1950 opening scenario", cabinet: [], offices: [["Monarch", "Romus Toras", undefined, "head"], ["Crown Princess", "Vina Toras", undefined, "head"], ["Grand Vizier", "Hugo Toras", undefined, "head"]] },
};

export function enrichTemplate(id: string, category: string, p: Parliament): Parliament {
  const partyId = (abbr?: string) => p.parties.find((party) => party.abbreviation === abbr)?.id ?? null;
  const ids = (abbrs: string[]) => abbrs.flatMap((abbr) => { const value = partyId(abbr); return value ? [value] : []; });
  p.parties = p.parties.map((party) => ({ ...party, ideologies: templateIdeologies(party.ideologies, party.manualCompass.x, party.manualCompass.y) }));
  const detail = DETAILS[id];
  if (detail) {
    if (detail.cabinet) p.coalition = ids(detail.cabinet);
    if (detail.voters !== undefined) p.voters = detail.voters;
    if (detail.electorate !== undefined) p.electorate = detail.electorate;
    if (detail.validVotes !== undefined) p.validVotes = detail.validVotes;
    if (detail.shares) {
      p.parties = p.parties.map((party) => ({ ...party, votes: detail.shares?.[party.abbreviation] ?? 0 }));
      p.voteSharesReal = true;
    }
    p.government = { system: detail.system, name: detail.name, kind: "", supportIds: ids(detail.support ?? []), posts: detail.offices.map(([title, holder, abbr, group]) => post(title, group ?? "cabinet", partyId(abbr), holder)) };
  } else if (category === "fictional" && id !== "fictional-blank" && p.government.posts.length === 0) {
    const system = /corporate/.test(id) ? "corporatist-state" : /kurdish/.test(id) ? "confederal-commune" : /ussr/.test(id) ? "council-republic" : /scandinavia|german-empire|ottoman/.test(id) ? "constitutional-monarchy" : "parliamentary-republic";
    const cabinet = p.coalition.flatMap((value) => { const party = p.parties.find((x) => x.id === value); return party ? [party] : []; });
    p.government = buildGovernment(system, cabinet, [], { name: "Scenario government" });
  }
  // Electoral alliances remain distinct from the cabinet coalition.
  const addBloc = (name: string, color: string, members: string[], leader: string, ideologies: string[]) => {
    p.blocs.push({ id: uid(), name, color, partyIds: ids(members), leaderId: partyId(leader), ideologies: templateIdeologies(ideologies), roles: {} });
  };
  if (id === "de-2025") addBloc("Christian Democratic Union / Christian Social Union", "#151518", ["CDU", "CSU"], "CDU", ["Christian democracy", "Liberal conservatism"]);
  if (id === "whatif-weimar-united-front") {
    addBloc("SPD–KPD United Front", "#c52939", ["SPD", "KPD"], "SPD", ["Anti-fascism", "Social democracy", "Communism"]);
    p.coalition = ids(["SPD", "KPD", "Z", "BVP", "DStP"]);
    p.government = buildGovernment("parliamentary-republic", p.coalition.flatMap((value) => { const party = p.parties.find((x) => x.id === value); return party ? [party] : []; }), [], { name: "United Front confidence agreement · hypothetical 1932", kind: "popular-front" });
  }
  if (id === "cl-1973") {
    addBloc("Popular Unity", "#bd3443", ["PS", "PC", "PR", "MAPU", "IC"], "PS", ["Socialism", "Anti-imperialism"]);
    addBloc("Confederation of Democracy", "#3862a2", ["PDC", "PN", "PIR", "DR"], "PDC", ["Big tent", "Anti-communism"]);
  }
  return p;
}