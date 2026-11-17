const ADJ = ["United", "Democratic", "Popular", "National", "Free", "New", "Civic", "People's", "Patriotic", "Reform", "Independent", "Modern", "Progressive", "Radical", "Grand", "Republican", "Unity"];
const THEME = ["Socialist", "Labour", "Liberal", "Conservative", "Green", "Christian", "Workers'", "Farmers'", "Social Democratic", "Centre", "Freedom", "Pirate", "Federalist", "Ecologist", "Communist", "Libertarian", "Agrarian", "Sovereignty"];
const NOUN = ["Party", "Alliance", "Front", "Union", "Movement", "League", "Coalition", "Congress", "Bloc", "Assembly", "Rally", "Federation"];
const COLORS = ["#d7263d", "#f46036", "#2e86ab", "#1b998b", "#c5d86d", "#6a994e", "#ffbe0b", "#3a86ff", "#0b3954", "#e07a5f", "#81b29a", "#9b2226", "#005f73", "#ee9b00", "#ca6702", "#0a9396", "#264653", "#e76f51", "#2a9d8f", "#bc4749"];

const pick = <T,>(a: T[]): T => a[Math.floor(Math.random() * a.length)] as T;

export function randomPartyName(country: string) {
  const short = country.replace(/^(The )?(Republic|Kingdom|Federation|State|Commonwealth|Union) of /i, "").trim();
  const forms = [
    () => `${pick(ADJ)} ${pick(THEME)} ${pick(NOUN)} of ${short}`,
    () => `${pick(THEME)} ${pick(NOUN)}`,
    () => `${pick(ADJ)} ${pick(NOUN)} for ${short}`,
    () => `${pick(ADJ)} ${pick(THEME)} ${pick(NOUN)}`,
  ];
  return pick(forms)();
}

export function randomColor() {
  return pick(COLORS);
}

const SKIP = new Set(["of", "for", "the", "and", "&", "de", "la", "le", "del"]);

export function abbreviate(name: string) {
  const letters = name
    .split(/[\s-]+/)
    .filter((w) => w && !SKIP.has(w.toLowerCase()))
    .map((w) => w.replace(/[^\p{L}\p{N}]/gu, "")[0] ?? "")
    .join("")
    .toUpperCase();
  return letters.slice(0, 6) || "?";
}

const FIRST = ["Ana", "Mateo", "Ingrid", "Kofi", "Lena", "Rafael", "Amira", "Jonas", "Priya", "Tomás", "Elin", "Yusuf", "Marta", "Oskar", "Sofia", "Diego", "Hana", "Viktor"];
const LAST = ["Lindqvist", "Moreno", "Okafor", "Novak", "Haddad", "Berg", "Castillo", "Kowalski", "Rossi", "Andersson", "Nakamura", "Silva", "Dubois", "Petrov", "Mensah", "Larsen"];

export function randomLeader() {
  return `${pick(FIRST)} ${pick(LAST)}`;
}

export function uid() {
  return Math.random().toString(36).slice(2, 10);
}
