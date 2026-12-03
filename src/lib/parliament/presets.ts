import { defaultGovernment } from "./government";
import { profile } from "./issues";
import { abbreviate, uid } from "./names";
import { DEFAULT_LABELS } from "./compass";
import type { CorporateChamber, Parliament, Party } from "./types";

export function defaultCorporate(): CorporateChamber {
  return {
    unions: { label: "Unions", seats: 60, affiliations: {} },
    employers: { label: "Employers", seats: 60, affiliations: {} },
  };
}

/** Defaults for fields added after the first version, so old saves keep working. */
export function parliamentExtras(): Pick<Parliament, "blocs" | "viewMode" | "labels" | "corporate" | "government" | "voteSharesReal"> {
  return {
    blocs: [],
    viewMode: "parties",
    labels: { ...DEFAULT_LABELS, spectrum: [...DEFAULT_LABELS.spectrum] },
    corporate: defaultCorporate(),
    government: defaultGovernment(),
    voteSharesReal: false,
  };
}

export function makeParty(p: Partial<Party> & Pick<Party, "name" | "color">): Party {
  return {
    id: uid(),
    abbreviation: abbreviate(p.name),
    leader: "",
    ideologies: [],
    positions: profile(0, 0),
    seats: 0,
    votes: 0,
    members: 0,
    compassMode: "auto",
    manualCompass: { x: 0, y: 0 },
    spectrumMode: "auto",
    manualSpectrum: { from: 3, to: 3 },
    ...p,
  };
}

const base: Omit<Parliament, "parties" | "name" | "country" | "totalSeats"> = {
  shape: "hemicycle",
  rows: 0,
  seatMode: "manual",
  method: "dhondt",
  threshold: 0,
  voters: 0,
  electorate: 0,
  sortMode: "spectrum",
  coalition: [],
  ...parliamentExtras(),
};

export function arcadiaPreset(): Parliament {
  const parties = [
    makeParty({ name: "United Socialist Party of Arcadia", abbreviation: "PSUA", color: "#c1121f", leader: "Ana Moreno", ideologies: ["Socialism", "Bolivarianism", "Left-wing populism"], positions: profile(-85, 35, { secularism: -40, values: -10, centralization: 60, speech: 50 }), seats: 38, votes: 12.4 }),
    makeParty({ name: "Green Future", abbreviation: "GF", color: "#4f9d3a", leader: "Elin Berg", ideologies: ["Green politics", "Eco-socialism", "Progressivism"], positions: profile(-50, -55, { environment: -100, military: -70 }), seats: 26, votes: 8.9 }),
    makeParty({ name: "Social Democratic Labour Party", abbreviation: "SDLP", color: "#e5383b", leader: "Jonas Lindqvist", ideologies: ["Social democracy", "Labourism", "Pro-Europeanism"], positions: profile(-40, -15, { labour: -70, welfare: -60 }), seats: 71, votes: 23.6 }),
    makeParty({ name: "Liberal Centre", abbreviation: "LC", color: "#f4a261", leader: "Sofia Dubois", ideologies: ["Social liberalism", "Centrism", "Federalism"], positions: profile(10, -40, { centralization: -60 }), seats: 29, votes: 9.8 }),
    makeParty({ name: "Christian Democratic Union", abbreviation: "CDU", color: "#1d3557", leader: "Viktor Novak", ideologies: ["Christian democracy", "Social conservatism"], positions: profile(25, 45, { secularism: 70, values: 65, welfare: -10 }), seats: 64, votes: 21.2 }),
    makeParty({ name: "Free Market Alliance", abbreviation: "FMA", color: "#ffb703", leader: "Oskar Andersson", ideologies: ["Classical liberalism", "Libertarianism"], positions: profile(80, -55, { immigration: 0 }), seats: 21, votes: 7.1 }),
    makeParty({ name: "National Sovereignty Front", abbreviation: "NSF", color: "#023e8a", leader: "Marta Kowalski", ideologies: ["National conservatism", "Right-wing populism", "Euroscepticism"], positions: profile(45, 80, { immigration: 100, nationalism: 95, welfare: 10 }), seats: 51, votes: 17.0 }),
  ];
  return {
    ...base,
    name: "National Assembly",
    country: "Republic of Arcadia",
    totalSeats: 300,
    parties,
  };
}

export function riksdagPreset(): Parliament {
  const parties = [
    makeParty({ name: "Left Party", abbreviation: "V", color: "#af0000", ideologies: ["Socialism", "Feminism", "Euroscepticism"], positions: profile(-75, -30, { nationalism: 0 }), seats: 24, votes: 6.75 }),
    makeParty({ name: "Social Democrats", abbreviation: "S", color: "#e8112d", ideologies: ["Social democracy", "Nordic model", "Pro-Europeanism"], positions: profile(-40, -10, { immigration: 20 }), seats: 107, votes: 30.33 }),
    makeParty({ name: "Green Party", abbreviation: "MP", color: "#83cf39", ideologies: ["Green politics", "Feminism", "Progressivism"], positions: profile(-40, -55, { environment: -100 }), seats: 18, votes: 5.08 }),
    makeParty({ name: "Centre Party", abbreviation: "C", color: "#009933", ideologies: ["Liberalism", "Agrarianism", "Localism"], positions: profile(30, -40, { centralization: -70 }), seats: 24, votes: 6.71 }),
    makeParty({ name: "Liberals", abbreviation: "L", color: "#006ab3", ideologies: ["Liberalism", "Pro-Europeanism"], positions: profile(35, -10, { justice: 40, immigration: 30 }), seats: 16, votes: 4.61 }),
    makeParty({ name: "Moderate Party", abbreviation: "M", color: "#52bdec", ideologies: ["Liberal conservatism", "Fiscal conservatism"], positions: profile(55, 25, { justice: 70, immigration: 50 }), seats: 68, votes: 19.1 }),
    makeParty({ name: "Christian Democrats", abbreviation: "KD", color: "#000077", ideologies: ["Christian democracy", "Social conservatism"], positions: profile(40, 45, { secularism: 40, values: 60 }), seats: 19, votes: 5.34 }),
    makeParty({ name: "Sweden Democrats", abbreviation: "SD", color: "#dddd00", ideologies: ["National conservatism", "Right-wing populism", "Euroscepticism"], positions: profile(25, 75, { immigration: 100, nationalism: 85, welfare: -10 }), seats: 73, votes: 20.54 }),
  ];
  return {
    ...base,
    name: "Riksdag",
    country: "Kingdom of Sweden",
    totalSeats: 349,
    method: "sainte-lague-modified",
    threshold: 4,
    parties,
  };
}

export function bundestagPreset(): Parliament {
  const parties = [
    makeParty({ name: "The Left", abbreviation: "Linke", color: "#be3075", ideologies: ["Democratic socialism", "Left-wing populism"], positions: profile(-75, -35), seats: 64, votes: 8.8 }),
    makeParty({ name: "Social Democratic Party", abbreviation: "SPD", color: "#e3000f", ideologies: ["Social democracy", "Pro-Europeanism"], positions: profile(-35, -10), seats: 120, votes: 16.4 }),
    makeParty({ name: "Alliance 90/The Greens", abbreviation: "Grüne", color: "#46962b", ideologies: ["Green politics", "Green liberalism", "Pro-Europeanism"], positions: profile(-25, -50, { environment: -95 }), seats: 85, votes: 11.6 }),
    makeParty({ name: "South Schleswig Voters' Association", abbreviation: "SSW", color: "#003c8f", ideologies: ["Minority rights", "Regionalism", "Social liberalism"], positions: profile(-20, -40), seats: 1, votes: 0.2 }),
    makeParty({ name: "Christian Democratic Union / Christian Social Union", abbreviation: "CDU/CSU", color: "#151518", ideologies: ["Christian democracy", "Liberal conservatism"], positions: profile(40, 35, { secularism: 35 }), seats: 208, votes: 28.5 }),
    makeParty({ name: "Alternative for Germany", abbreviation: "AfD", color: "#009ee0", ideologies: ["Right-wing populism", "National conservatism", "Euroscepticism"], positions: profile(45, 80, { immigration: 100, nationalism: 90 }), seats: 152, votes: 20.8 }),
  ];
  return {
    ...base,
    name: "Bundestag",
    country: "Federal Republic of Germany",
    totalSeats: 630,
    threshold: 5,
    method: "sainte-lague",
    parties,
  };
}

export function blankPreset(): Parliament {
  return { ...base, name: "New Parliament", country: "Republic of Nowhere", totalSeats: 200, parties: [] };
}

export const PRESETS = [
  { id: "arcadia", label: "Republic of Arcadia (fictional)", make: arcadiaPreset },
  { id: "riksdag", label: "Sweden — Riksdag 2022", make: riksdagPreset },
  { id: "bundestag", label: "Germany — Bundestag 2025", make: bundestagPreset },
  { id: "blank", label: "Blank chamber", make: blankPreset },
];
