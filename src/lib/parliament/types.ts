export type ChamberShape = "hemicycle" | "horseshoe" | "circle" | "westminster" | "classroom";
export type SeatMode = "manual" | "votes";
export type AllocationMethod = "dhondt" | "sainte-lague" | "sainte-lague-modified" | "hare";
export type SortMode = "spectrum" | "seats" | "custom";

export interface CompassPoint {
  /** Economic axis, -10 (left) to 10 (right) */
  x: number;
  /** Social axis, -10 (libertarian) to 10 (authoritarian) */
  y: number;
}

export interface SpectrumRange {
  from: number;
  to: number;
}

export interface Party {
  id: string;
  name: string;
  abbreviation: string;
  leader: string;
  color: string;
  ideologies: string[];
  /** Issue id -> -100..100 */
  positions: Record<string, number>;
  seats: number;
  votes: number;
  compassMode: "auto" | "manual";
  manualCompass: CompassPoint;
  spectrumMode: "auto" | "manual";
  manualSpectrum: SpectrumRange;
}

export interface Parliament {
  name: string;
  country: string;
  totalSeats: number;
  shape: ChamberShape;
  /** 0 = automatic */
  rows: number;
  seatMode: SeatMode;
  method: AllocationMethod;
  threshold: number;
  sortMode: SortMode;
  parties: Party[];
  coalition: string[];
}
