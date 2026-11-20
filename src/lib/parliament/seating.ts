import type { DerivedParliament } from "./derive";
import type { Bloc } from "./types";

export const VACANT_COLOR = "var(--seat-empty)";
export const UNAFFILIATED_COLOR = "var(--seat-independent)";

export interface SeatAssignment {
  /** Party holding the seat (null = vacant or unaffiliated). */
  partyId: string | null;
  /** The coloured group the seat belongs to: a bloc id in bloc view, otherwise the party id. */
  unitId: string | null;
  color: string;
  name: string;
  group: "elected" | "unions" | "employers";
}

/**
 * Colour every seat of the chamber, in layout order:
 * elected seats (party seating order, then vacancies), union seats, employer seats.
 */
export function seatAssignments(derived: DerivedParliament, blocs: Bloc[]): SeatAssignment[] {
  const blocById = new Map(blocs.map((b) => [b.id, b]));
  const byId = new Map(derived.parties.map((p) => [p.id, p]));
  const useBlocs = derived.viewMode === "blocs";

  const forParty = (id: string, group: SeatAssignment["group"]): SeatAssignment => {
    const p = byId.get(id)!;
    const bloc = useBlocs && p.blocId ? blocById.get(p.blocId) : undefined;
    return {
      partyId: p.id,
      unitId: bloc ? bloc.id : p.id,
      color: bloc ? bloc.color : p.color,
      name: bloc ? `${bloc.name} · ${p.name}` : p.name,
      group,
    };
  };

  const out: SeatAssignment[] = [];
  for (const p of derived.seating) for (let i = 0; i < p.electedSeats; i++) out.push(forParty(p.id, "elected"));
  while (out.length < derived.chamberSize)
    out.push({ partyId: null, unitId: null, color: VACANT_COLOR, name: "Vacant seat", group: "elected" });

  if (derived.corporate) {
    for (const key of ["unions", "employers"] as const) {
      const g = derived.corporate[key];
      for (const s of g.slices) {
        for (let i = 0; i < s.seats; i++) {
          out.push(
            s.partyId
              ? forParty(s.partyId, key)
              : { partyId: null, unitId: null, color: UNAFFILIATED_COLOR, name: `${g.label || key} · no party`, group: key },
          );
        }
      }
    }
  }
  return out;
}

/** Whether a seat should be faded: focus/hover wins, otherwise fade everything outside the coalition. */
export function isSeatDimmed(
  seat: Pick<SeatAssignment, "partyId" | "unitId">,
  active: string | null,
  coalition: string[],
): boolean {
  if (active) return seat.partyId !== active && seat.unitId !== active;
  if (coalition.length) return !seat.partyId || !coalition.includes(seat.partyId);
  return false;
}
