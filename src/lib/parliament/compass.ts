import { ISSUES } from "./issues";
import type { CompassLabels, CompassPoint, Party, SpectrumRange } from "./types";

export const SPECTRUM = [
  "Far-Left",
  "Left-Wing",
  "Centre-Left",
  "Centre",
  "Centre-Right",
  "Right-Wing",
  "Far-Right",
] as const;

export const DEFAULT_LABELS: CompassLabels = {
  spectrum: [...SPECTRUM],
  left: "Left",
  right: "Right",
  top: "Authoritarian",
  bottom: "Libertarian",
};

/** The seven spectrum steps built from the left and right words ("Left" → "Centre-Left", "Far-Left"…). */
export function spectrumFromSides(left: string, right: string): string[] {
  return [`Far-${left}`, `${left}-Wing`, `Centre-${left}`, "Centre", `Centre-${right}`, `${right}-Wing`, `Far-${right}`];
}

/**
 * Fill any blank custom label with its default. Spectrum steps that were not renamed
 * follow the left/right words, so renaming "Left" also renames "Centre-Left" etc.
 */
export function resolveLabels(labels?: Partial<CompassLabels> | null): CompassLabels {
  const pick = (v: string | undefined, d: string) => (v && v.trim() ? v.trim() : d);
  const left = pick(labels?.left, DEFAULT_LABELS.left);
  const right = pick(labels?.right, DEFAULT_LABELS.right);
  const sides = spectrumFromSides(left, right);
  return {
    spectrum: SPECTRUM.map((d, i) => {
      const v = labels?.spectrum?.[i]?.trim();
      return v && v !== d ? v : (sides[i] ?? d);
    }),
    left,
    right,
    top: pick(labels?.top, DEFAULT_LABELS.top),
    bottom: pick(labels?.bottom, DEFAULT_LABELS.bottom),
  };
}

export const CENTRE_INDEX = 3;
/** A spectrum label may span at most this many steps (e.g. Centre-Left → Centre-Right). */
export const MAX_SPECTRUM_SPAN = 2;

const THRESHOLDS = [-7.5, -4.5, -1.5, 1.5, 4.5, 7.5];

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export function spectrumIndex(score: number): number {
  let i = 0;
  while (i < THRESHOLDS.length && score >= (THRESHOLDS[i] ?? Infinity)) i++;
  return i;
}

/** Compass point computed from a party's issue positions. */
export function autoCompass(positions: Record<string, number>): CompassPoint {
  let ex = 0,
    ew = 0,
    sy = 0,
    sw = 0;
  for (const issue of ISSUES) {
    const v = positions[issue.id] ?? 0;
    if (issue.axis === "economic") {
      ex += v * issue.weight;
      ew += issue.weight;
    } else {
      sy += v * issue.weight;
      sw += issue.weight;
    }
  }
  return {
    x: round1(clamp(ew ? ex / ew / 10 : 0, -10, 10)),
    y: round1(clamp(sw ? sy / sw / 10 : 0, -10, 10)),
  };
}

const round1 = (v: number) => Math.round(v * 10) / 10;

export function partyCompass(p: Pick<Party, "compassMode" | "manualCompass" | "positions">) {
  return p.compassMode === "manual" ? p.manualCompass : autoCompass(p.positions);
}

/** Left–right score (-10..10). Economics dominate; social authoritarianism nudges right. */
export function spectrumScore(point: CompassPoint): number {
  return clamp(0.78 * point.x + 0.22 * point.y, -10, 10);
}

/** How internally mixed a party's positions are (0 = perfectly consistent). */
export function positionSpread(positions: Record<string, number>): number {
  const vals = ISSUES.map((i) => (positions[i.id] ?? 0) / 10);
  const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
  const variance = vals.reduce((a, b) => a + (b - mean) ** 2, 0) / vals.length;
  return Math.max(0, Math.sqrt(variance) * 0.32 - 0.6);
}

/** Enforce the two-step rule: a range may never span more than MAX_SPECTRUM_SPAN steps. */
export function clampSpectrumRange(range: SpectrumRange, anchor?: number): SpectrumRange {
  let from = clamp(Math.round(Math.min(range.from, range.to)), 0, 6);
  let to = clamp(Math.round(Math.max(range.from, range.to)), 0, 6);
  if (to - from > MAX_SPECTRUM_SPAN) {
    const core = anchor ?? from;
    from = Math.max(from, core - 1);
    to = Math.min(to, core + 1);
    if (to - from > MAX_SPECTRUM_SPAN) to = from + MAX_SPECTRUM_SPAN;
  }
  return { from, to };
}

export function spectrumRangeFor(score: number, spread: number): SpectrumRange {
  const core = spectrumIndex(score);
  const lo = spectrumIndex(score - spread);
  const hi = spectrumIndex(score + spread);
  return clampSpectrumRange({ from: lo, to: hi }, core);
}

export function formatSpectrum(range: SpectrumRange, labels?: Partial<CompassLabels> | null): string {
  const names = resolveLabels(labels).spectrum;
  const step = (i: number): string => names[i] ?? "Centre";
  const { from, to } = clampSpectrumRange(range);
  if (from === to) return step(from);
  // Same side of centre: read from the centre outwards ("Centre-Left to Left-Wing").
  if (to <= CENTRE_INDEX) return `${step(to)} to ${step(from)}`;
  return `${step(from)} to ${step(to)}`;
}

export function partySpectrum(p: Party): SpectrumRange {
  if (p.spectrumMode === "manual") return clampSpectrumRange(p.manualSpectrum);
  return spectrumRangeFor(spectrumScore(partyCompass(p)), positionSpread(p.positions));
}

export function partySpectrumLabel(p: Party, labels?: Partial<CompassLabels> | null): string {
  return formatSpectrum(partySpectrum(p), labels);
}

export function quadrantName(point: CompassPoint, labels?: Partial<CompassLabels> | null): string {
  const l = resolveLabels(labels);
  const { x, y } = point;
  if (Math.abs(x) < 1 && Math.abs(y) < 1) return "Centrist";
  const v = y >= 0 ? l.top : l.bottom;
  const h = x < 0 ? l.left : l.right;
  if (Math.abs(x) < 1) return `${v} Centre`;
  if (Math.abs(y) < 1) return `Economic ${h}`;
  return `${v} ${h}`;
}

export function compassDistance(a: CompassPoint, b: CompassPoint) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}
