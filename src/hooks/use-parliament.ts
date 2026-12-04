import { useCallback, useEffect, useState } from "react";

import { abbreviate, randomColor, randomLeader, randomPartyName, uid } from "@/lib/parliament/names";
import { arcadiaPreset, defaultCorporate, makeParty } from "@/lib/parliament/presets";
import { resolveLabels } from "@/lib/parliament/compass";
import { profile } from "@/lib/parliament/issues";
import { normalizeGovernment } from "@/lib/parliament/government";
import type { Bloc, CorporateGroup, Parliament, Party } from "@/lib/parliament/types";

const STORAGE_KEY = "parliament-simulator:v1";

export function encodeShare(p: Parliament) {
  const json = JSON.stringify(p);
  return btoa(unescape(encodeURIComponent(json)));
}

export function decodeShare(s: string): Parliament | null {
  try {
    const parsed = JSON.parse(decodeURIComponent(escape(atob(s))));
    return isParliament(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function isParliament(v: unknown): v is Parliament {
  return (
    !!v &&
    typeof v === "object" &&
    Array.isArray((v as Parliament).parties) &&
    typeof (v as Parliament).totalSeats === "number"
  );
}

/** Fill in fields that older saves, files and links don't have yet. */
export function normalize(p: Parliament): Parliament {
  const fresh = arcadiaPreset();
  const corp = defaultCorporate();
  const group = (g: Partial<CorporateGroup> | undefined, d: CorporateGroup): CorporateGroup => ({
    label: g?.label ?? d.label,
    seats: typeof g?.seats === "number" ? g.seats : d.seats,
    affiliations: { ...(g?.affiliations ?? {}) },
  });
  return {
    ...fresh,
    ...p,
    coalition: p.coalition ?? [],
    blocs: (p.blocs ?? []).map((b) => { const old = b as typeof b & { ideology?: string }; return { ...b, ideologies: b.ideologies ?? (old.ideology ? [old.ideology] : []), leaderId: b.leaderId ?? null, roles: { ...(b.roles ?? {}) }, partyIds: [...(b.partyIds ?? [])] }; }),
    viewMode: p.viewMode === "blocs" ? "blocs" : "parties",
    labels: resolveLabels(p.labels),
    corporate: {
      unions: group(p.corporate?.unions, corp.unions),
      employers: group(p.corporate?.employers, corp.employers),
    },
    government: normalizeGovernment(p.government),
    parties: p.parties.map((party) => ({ ...makeParty({ name: party.name, color: party.color }), ...party })),
  };
}

const withoutKey = (r: Record<string, number>, key: string) => {
  const { [key]: _drop, ...rest } = r;
  return rest;
};

const rand = (min: number, max: number) => Math.round(min + Math.random() * (max - min));

export function randomParty(country: string): Party {
  const name = randomPartyName(country);
  const e = rand(-90, 90);
  const s = rand(-90, 90);
  const positions = profile(e, s);
  for (const k of Object.keys(positions)) {
    positions[k] = Math.max(-100, Math.min(100, (positions[k] ?? 0) + rand(-30, 30)));
  }
  return makeParty({
    name,
    abbreviation: abbreviate(name),
    color: randomColor(),
    leader: randomLeader(),
    positions,
    seats: rand(5, 40),
    votes: rand(2, 20),
  });
}

export function useParliament() {
  const [parl, setParl] = useState<Parliament>(arcadiaPreset);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const hash = window.location.hash;
    const shared = hash.startsWith("#p=") ? decodeShare(hash.slice(3)) : null;
    if (shared) {
      setParl(normalize(shared));
      history.replaceState(null, "", window.location.pathname);
    } else {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (isParliament(parsed)) setParl(normalize(parsed));
        }
      } catch {
        /* ignore corrupt storage */
      }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const t = setTimeout(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(parl)), 250);
    return () => clearTimeout(t);
  }, [parl, hydrated]);

  const update = useCallback((patch: Partial<Parliament>) => setParl((p) => ({ ...p, ...patch })), []);

  const updateParty = useCallback(
    (id: string, patch: Partial<Party>) =>
      setParl((p) => ({ ...p, parties: p.parties.map((x) => (x.id === id ? { ...x, ...patch } : x)) })),
    [],
  );

  const addParty = useCallback((party: Party) => setParl((p) => ({ ...p, parties: [...p.parties, party] })), []);

  const removeParty = useCallback(
    (id: string) =>
      setParl((p) => ({
        ...p,
        parties: p.parties.filter((x) => x.id !== id),
        coalition: p.coalition.filter((c) => c !== id),
        government: { ...p.government, supportIds: p.government.supportIds.filter((x) => x !== id), posts: p.government.posts.map((g) => (g.partyId === id ? { ...g, partyId: null } : g)) },
        blocs: p.blocs.map((b) => ({ ...b, partyIds: b.partyIds.filter((x) => x !== id) })),
        corporate: {
          unions: { ...p.corporate.unions, affiliations: withoutKey(p.corporate.unions.affiliations, id) },
          employers: { ...p.corporate.employers, affiliations: withoutKey(p.corporate.employers.affiliations, id) },
        },
      })),
    [],
  );

  const duplicateParty = useCallback(
    (id: string) =>
      setParl((p) => {
        const src = p.parties.find((x) => x.id === id);
        if (!src) return p;
        const copy = { ...src, id: uid(), name: `${src.name} (copy)`, positions: { ...src.positions } };
        return { ...p, parties: [...p.parties, copy] };
      }),
    [],
  );

  const moveParty = useCallback(
    (id: string, dir: -1 | 1) =>
      setParl((p) => {
        const i = p.parties.findIndex((x) => x.id === id);
        const j = i + dir;
        if (i < 0 || j < 0 || j >= p.parties.length) return p;
        const parties = [...p.parties];
        const a = parties[i];
        const b = parties[j];
        if (!a || !b) return p;
        parties[i] = b;
        parties[j] = a;
        return { ...p, parties, sortMode: "custom" };
      }),
    [],
  );

  const toggleCoalition = useCallback(
    (id: string) =>
      setParl((p) => ({
        ...p,
        coalition: p.coalition.includes(id) ? p.coalition.filter((c) => c !== id) : [...p.coalition, id],
      })),
    [],
  );

  const upsertBloc = useCallback(
    (bloc: Bloc) =>
      setParl((p) => {
        // A party can only be in one bloc: joining this one removes it from the others.
        const others = p.blocs
          .filter((b) => b.id !== bloc.id)
          .map((b) => ({ ...b, partyIds: b.partyIds.filter((id) => !bloc.partyIds.includes(id)) }));
        const exists = p.blocs.some((b) => b.id === bloc.id);
        const blocs = exists
          ? p.blocs.map((b) => (b.id === bloc.id ? bloc : others.find((o) => o.id === b.id) ?? b))
          : [...others, bloc];
        return { ...p, blocs };
      }),
    [],
  );

  const removeBloc = useCallback(
    (id: string) =>
      setParl((p) => {
        const blocs = p.blocs.filter((b) => b.id !== id);
        return { ...p, blocs, viewMode: blocs.length ? p.viewMode : "parties" };
      }),
    [],
  );

  return {
    parl,
    setParl: (p: Parliament) => setParl(normalize(p)),
    upsertBloc,
    removeBloc,
    update,
    updateParty,
    addParty,
    removeParty,
    duplicateParty,
    moveParty,
    toggleCoalition,
  };
}

export type ParliamentStore = ReturnType<typeof useParliament>;
