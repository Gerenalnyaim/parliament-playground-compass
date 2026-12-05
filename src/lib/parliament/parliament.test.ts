import { describe, expect, it } from "vitest";

import { clampSpectrumRange, formatSpectrum, spectrumRangeFor, autoCompass, resolveLabels, DEFAULT_LABELS } from "./compass";
import { setBlocRole, toggleBlocMember } from "./blocs";
import type { Bloc } from "./types";
import { profile } from "./issues";
import { chamberLayout } from "./layout";
import { allocateSeats, majorityOf } from "./seats";
import { billPasses, partyVote } from "./vote";
import { defaultGovernment, distributePosts } from "./government";
import { IDEOLOGIES, IDEOLOGY_BY_NAME } from "./ideologies";
import { TEMPLATES } from "./templates";
import { approxVotes } from "./votes-estimate";

const votes = [
  { id: "A", votes: 100000 },
  { id: "B", votes: 80000 },
  { id: "C", votes: 30000 },
  { id: "D", votes: 20000 },
];

describe("template ideology catalogue", () => {
  it.each(["Food sovereignty", "Participatory democracy", "Democratic pan-Arabism", "Anti-austerity", "State capitalism"])("includes %s for selection", (name) => {
    expect(IDEOLOGIES.some((ideology) => ideology.name === name)).toBe(true);
  });
  it("keeps every ideology used in every template selectable", () => {
    const missing = TEMPLATES.flatMap((template) => template.make().parties.flatMap((party) => party.ideologies.filter((name) => !IDEOLOGY_BY_NAME[name])));
    expect([...new Set(missing)]).toEqual([]);
  });
  it("gives every template party at least five ideologies", () => {
    const short = TEMPLATES.flatMap((template) => template.make().parties.filter((party) => party.ideologies.length < 5).map((party) => `${template.id}: ${party.name}`));
    // Arcadia uses the original preset rather than buildChamber and is not enriched yet.
    expect(short.filter((name) => !name.startsWith("fictional-arcadia:"))).toEqual([]);
  });
  it("lists all represented Indian parties individually and preserves 543 seats", () => {
    const template = TEMPLATES.find((item) => item.id === "in-2024");
    expect(template).toBeDefined();
    if (!template) throw new Error("Missing India template");
    const parliament = template.make();
    expect(parliament.parties.reduce((total, party) => total + party.seats, 0)).toBe(543);
    expect(parliament.parties.find((party) => party.abbreviation === "BAP")?.seats).toBe(1);
    expect(parliament.parties.some((party) => /other/i.test(party.name))).toBe(false);
  });
  it("does not inflate official vote shares to cover unrepresented parties", () => {
    const count = approxVotes({ voters: 1100, validVotes: 1000, seatMode: "manual", voteSharesReal: true, parties: [] }, { id: "a", votes: 10, electedSeats: 1 }, { parties: [{ electedSeats: 1 }] });
    expect(count).toBe(100);
  });
});

describe("seat allocation", () => {
  it("D'Hondt gives 4/3/1/0 for the textbook example", () => {
    expect(allocateSeats(votes, 8, "dhondt")).toEqual({ A: 4, B: 3, C: 1, D: 0 });
  });
  it("Sainte-Laguë gives 3/3/1/1", () => {
    expect(allocateSeats(votes, 8, "sainte-lague")).toEqual({ A: 3, B: 3, C: 1, D: 1 });
  });
  it("Hare largest remainder gives 3/3/1/1", () => {
    expect(allocateSeats(votes, 8, "hare")).toEqual({ A: 3, B: 3, C: 1, D: 1 });
  });
  it("parties under the threshold get no seats", () => {
    expect(allocateSeats(votes, 8, "sainte-lague", 10)["D"]).toBe(0);
  });
  it("majority is more than half the seats", () => {
    expect(majorityOf(349)).toBe(175);
    expect(majorityOf(300)).toBe(151);
  });
});

describe("spectrum labels", () => {
  it("a range never spans more than two steps", () => {
    // Centre-Left (2) stretched toward Far-Right (6) is cut to Centre-Right at most.
    const r = clampSpectrumRange({ from: 2, to: 6 }, 2);
    expect(r.to - r.from).toBeLessThanOrEqual(2);
    expect(r.to).toBeLessThanOrEqual(4);
  });
  it("very mixed parties still stay within two steps", () => {
    const r = spectrumRangeFor(-3, 20);
    expect(r.to - r.from).toBeLessThanOrEqual(2);
  });
  it("reads from the centre outwards on one side", () => {
    expect(formatSpectrum({ from: 1, to: 2 })).toBe("Centre-Left to Left-Wing");
    expect(formatSpectrum({ from: 4, to: 5 })).toBe("Centre-Right to Right-Wing");
  });
  it("crossing the centre reads left to right", () => {
    expect(formatSpectrum({ from: 2, to: 4 })).toBe("Centre-Left to Centre-Right");
  });
  it("single positions use one label", () => {
    expect(formatSpectrum({ from: 0, to: 0 })).toBe("Far-Left");
    expect(formatSpectrum({ from: 6, to: 6 })).toBe("Far-Right");
  });
  it("renaming Left updates every default left-side spectrum step", () => {
    const labels = resolveLabels({ ...DEFAULT_LABELS, left: "Malenyevism" });
    expect(labels.spectrum.slice(0, 3)).toEqual(["Far-Malenyevism", "Malenyevism-Wing", "Centre-Malenyevism"]);
  });
  it("keeps an explicitly renamed spectrum step when an axis changes", () => {
    const labels = resolveLabels({ ...DEFAULT_LABELS, left: "Socialism", spectrum: ["Revolutionary", ...DEFAULT_LABELS.spectrum.slice(1)] });
    expect(labels.spectrum[0]).toBe("Revolutionary");
    expect(labels.spectrum[1]).toBe("Socialism-Wing");
  });
});

describe("bloc roles", () => {
  const empty: Bloc = { id: "b", name: "Front", color: "#c1121f", ideologies: [], partyIds: [], leaderId: null, roles: {} };
  it("makes the first added party the leader", () => {
    expect(toggleBlocMember(empty, "a").leaderId).toBe("a");
  });
  it("has one leader and stores junior and minor partners", () => {
    let bloc = toggleBlocMember(toggleBlocMember(toggleBlocMember(empty, "a"), "b"), "c");
    bloc = setBlocRole(setBlocRole(bloc, "b", "leader"), "c", "minor");
    expect(bloc.leaderId).toBe("b");
    expect(bloc.roles).toEqual({ c: "minor" });
  });
  it("moves leadership to another member when the leader leaves", () => {
    const bloc = toggleBlocMember({ ...empty, partyIds: ["a", "b"], leaderId: "a" }, "a");
    expect(bloc.leaderId).toBe("b");
    expect(bloc.partyIds).toEqual(["b"]);
  });
});

describe("compass", () => {
  it("maps issue sliders to compass coordinates", () => {
    expect(autoCompass(profile(-100, 100))).toEqual({ x: -10, y: 10 });
    expect(autoCompass(profile(50, -50))).toEqual({ x: 5, y: -5 });
  });
});

describe("chamber layout", () => {
  it.each(["hemicycle", "horseshoe", "circle", "classroom", "westminster"] as const)(
    "%s places exactly the requested number of seats",
    (shape) => {
      for (const n of [1, 7, 101, 349, 650]) {
        expect(chamberLayout(n, shape, 0, Math.floor(n / 2)).seats).toHaveLength(n);
      }
    },
  );
});

describe("government posts", () => {
  it("sharing posts never assigns a ceremonial head of state to a party", () => {
    const gov = { ...defaultGovernment(), system: "constitutional-monarchy", posts: defaultGovernment().posts };
    const shared = distributePosts(gov, [{ id: "a", seats: 10 }]);
    expect(shared.posts[0]?.partyId).toBeNull();
    expect(shared.posts[1]?.partyId).toBe("a");
  });
});

describe("bill votes", () => {
  it("parties vote for proposals closer to their own view", () => {
    expect(partyVote(-80, -60, 0)).toBe("yes");
    expect(partyVote(80, -60, 0)).toBe("no");
  });
  it("two-thirds rule needs two thirds of votes cast", () => {
    expect(billPasses({ yes: 200, no: 100, abstain: 0 }, 300, "two-thirds")).toBe(true);
    expect(billPasses({ yes: 199, no: 101, abstain: 0 }, 300, "two-thirds")).toBe(false);
  });
});
