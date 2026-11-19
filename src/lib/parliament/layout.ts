import type { ChamberShape } from "./types";

export interface SeatPos {
  x: number;
  y: number;
}

export interface ChamberLayout {
  /** Seats in fill order (parties are poured in sequentially). */
  seats: SeatPos[];
  seatRadius: number;
  viewBox: { x: number; y: number; w: number; h: number };
  /** Decorative features */
  features: { type: "speaker" | "table" | "podium"; x: number; y: number; w: number; h: number }[];
  /** Text drawn under seat groups (corporatist chamber). */
  labels?: { x: number; y: number; text: string; size: number }[];
}

export interface CorporateLayoutInput {
  unions: number;
  employers: number;
  unionsLabel?: string;
  employersLabel?: string;
}

const ARCS: Record<"hemicycle" | "horseshoe" | "circle", { start: number; end: number; inner: number }> = {
  hemicycle: { start: Math.PI, end: 0, inner: 0.36 },
  horseshoe: { start: Math.PI * 1.22, end: -Math.PI * 0.22, inner: 0.4 },
  circle: { start: Math.PI * 1.43, end: -Math.PI * 0.43, inner: 0.44 },
};

function radial(n: number, shape: "hemicycle" | "horseshoe" | "circle", rowsOverride: number): ChamberLayout {
  const { start, end, inner } = ARCS[shape];
  const sweep = start - end;
  const R = 100;

  const capacityFor = (rows: number) => {
    const spacing = (1 - inner) / rows;
    const radii = Array.from({ length: rows }, (_, i) => inner + (i + 0.5) * spacing);
    const caps = radii.map((r) => Math.floor((sweep * r) / spacing) + 1);
    return { spacing, radii, caps, total: caps.reduce((a, b) => a + b, 0) };
  };

  let rows = Math.max(1, Math.floor(rowsOverride));
  if (!rowsOverride) {
    rows = 1;
    while (rows < 80 && capacityFor(rows).total < n) rows++;
  }
  let geo = capacityFor(rows);
  // A manual row count that is too small still has to fit every seat.
  while (geo.total < n && rows < 200) geo = capacityFor(++rows);

  // Distribute seats across rows in proportion to row length.
  const sumR = geo.radii.reduce((a, b) => a + b, 0);
  const exact = geo.radii.map((r) => (n * r) / sumR);
  const caps = geo.caps;
  const counts = exact.map((v, i) => Math.min(caps[i] ?? 0, Math.floor(v)));
  let given = counts.reduce((a, b) => a + b, 0);
  const order = exact.map((v, i) => ({ i, rem: v - Math.floor(v) })).sort((a, b) => b.rem - a.rem);
  let guard = 0;
  while (given < n && guard < 10000) {
    for (const { i } of order) {
      if (given >= n) break;
      const c = counts[i] ?? 0;
      if (c < (caps[i] ?? 0)) {
        counts[i] = c + 1;
        given++;
      }
    }
    guard++;
  }

  const seats: (SeatPos & { a: number; r: number })[] = [];
  geo.radii.forEach((r, row) => {
    const c = counts[row] ?? 0;
    for (let j = 0; j < c; j++) {
      const a = c === 1 ? (start + end) / 2 : start - (j * sweep) / (c - 1);
      seats.push({ x: Math.cos(a) * r * R, y: -Math.sin(a) * r * R, a, r });
    }
  });
  seats.sort((p, q) => q.a - p.a || p.r - q.r);

  const seatRadius = Math.min(geo.spacing * R * 0.42, 8);
  const pad = seatRadius * 1.6;
  const xs = seats.map((s) => s.x);
  const ys = seats.map((s) => s.y);
  const minX = Math.min(-R, ...xs) - pad;
  const maxX = Math.max(R, ...xs) + pad;
  const minY = Math.min(...ys, -R * (shape === "hemicycle" ? 1 : 1)) - pad;
  const maxY = Math.max(...ys, 0) + pad + (shape === "hemicycle" ? seatRadius : 0);

  const features: ChamberLayout["features"] =
    shape === "hemicycle"
      ? [{ type: "podium", x: -R * 0.12, y: -R * 0.06, w: R * 0.24, h: R * 0.06 }]
      : [{ type: "speaker", x: -R * 0.07, y: R * 0.05, w: R * 0.14, h: R * 0.1 }];

  return {
    seats: seats.map(({ x, y }) => ({ x, y })),
    seatRadius,
    viewBox: { x: minX, y: minY, w: maxX - minX, h: maxY - minY },
    features,
  };
}

function classroom(n: number, rowsOverride: number): ChamberLayout {
  const rows = rowsOverride || Math.max(1, Math.round(Math.sqrt(n / 2.4)));
  const cols = Math.max(1, Math.ceil(n / rows));
  const blockSize = Math.max(1, Math.ceil(cols / 3));
  const gap = 0.8;
  const seats: SeatPos[] = [];
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      if (seats.length >= n) break;
      seats.push({ x: c + Math.floor(c / blockSize) * gap, y: r + 2.2 });
    }
  }
  const width = cols + Math.floor((cols - 1) / blockSize) * gap;
  const scale = 10;
  const scaled = seats.map((s) => ({ x: s.x * scale, y: s.y * scale }));
  const seatRadius = scale * 0.4;
  return {
    seats: scaled,
    seatRadius,
    viewBox: { x: -scale, y: 0, w: width * scale + scale, h: (rows + 2.2) * scale + scale * 0.2 },
    features: [{ type: "podium", x: ((width - 1) * scale) / 2 - scale * 2, y: scale * 0.3, w: scale * 4, h: scale * 0.9 }],
  };
}

function westminster(n: number, govSeats: number, rowsOverride: number): ChamberLayout {
  const gov = Math.min(govSeats, n);
  const opp = n - gov;
  const big = Math.max(gov, opp, 1);
  const depth = rowsOverride || Math.max(2, Math.ceil(Math.sqrt(big / 5)));
  const cols = Math.max(1, Math.ceil(big / depth));
  const scale = 10;
  const aisle = 2.4;
  const seats: SeatPos[] = [];
  const bench = (count: number, dir: -1 | 1) => {
    let placed = 0;
    for (let c = 0; c < cols && placed < count; c++) {
      for (let r = 0; r < depth && placed < count; r++) {
        seats.push({ x: (c + 2) * scale, y: dir * (aisle / 2 + r + 0.5) * scale });
        placed++;
      }
    }
  };
  bench(gov, -1);
  bench(opp, 1);
  const half = (aisle / 2 + depth) * scale;
  return {
    seats,
    seatRadius: scale * 0.4,
    viewBox: { x: -scale * 0.2, y: -half - scale * 0.4, w: (cols + 2.4) * scale, h: half * 2 + scale * 0.8 },
    features: [
      { type: "speaker", x: scale * 0.1, y: -scale * 0.6, w: scale * 1.1, h: scale * 1.2 },
      { type: "table", x: scale * 2, y: -scale * 0.45, w: Math.min(cols, 6) * scale, h: scale * 0.9 },
    ],
  };
}

/**
 * Hemicycle for elected members plus two rectangular blocks under its legs:
 * unions on the left, employers on the right. Seats are returned in the order
 * elected → unions → employers.
 */
function corporatist(n: number, rowsOverride: number, corp: CorporateLayoutInput): ChamberLayout {
  const base = radial(n, "hemicycle", rowsOverride);
  const R = 100;
  const inner = ARCS.hemicycle.inner;
  const blockW = R * (1 - inner);
  const hemiPitch = base.seatRadius / 0.42;

  const fit = (m: number) => {
    let pitch = Math.min(hemiPitch, blockW / 3);
    let cols = Math.max(1, Math.floor(blockW / pitch));
    let rows = Math.ceil(m / cols);
    // Very large blocks get smaller seats rather than towering columns.
    while (m > 0 && rows > cols * 1.6 + 3 && pitch > 1.5) {
      pitch *= 0.92;
      cols = Math.max(1, Math.floor(blockW / pitch));
      rows = Math.ceil(m / cols);
    }
    return { pitch, cols, rows };
  };
  const u = Math.max(0, Math.floor(corp.unions));
  const e = Math.max(0, Math.floor(corp.employers));
  const fu = fit(u);
  const fe = fit(e);
  const pitch = Math.min(fu.pitch, fe.pitch);
  const cols = Math.max(1, Math.floor(blockW / pitch));
  const top = Math.max(base.seatRadius, pitch * 0.6) * 2.2;

  const block = (m: number, side: -1 | 1): SeatPos[] => {
    const out: SeatPos[] = [];
    const x0 = side === -1 ? -R : R * inner;
    const used = cols * pitch;
    const offset = (blockW - used) / 2 + pitch / 2;
    for (let i = 0; i < m; i++) {
      const c = i % cols;
      const r = Math.floor(i / cols);
      out.push({ x: x0 + offset + c * pitch, y: top + r * pitch });
    }
    return out;
  };

  const unionSeats = block(u, -1);
  const employerSeats = block(e, 1);
  const seatRadius = Math.min(base.seatRadius, pitch * 0.42);
  const rowsDeep = Math.max(Math.ceil(u / cols), Math.ceil(e / cols), 1);
  const labelSize = Math.max(6, Math.min(10, blockW / 9));
  const labelY = top + (rowsDeep - 1) * pitch + seatRadius + labelSize * 1.6;
  const labels: NonNullable<ChamberLayout["labels"]> = [];
  if (u > 0) labels.push({ x: -R * (1 + inner) / 2, y: labelY, text: (corp.unionsLabel || "Unions").toUpperCase(), size: labelSize });
  if (e > 0) labels.push({ x: (R * (1 + inner)) / 2, y: labelY, text: (corp.employersLabel || "Employers").toUpperCase(), size: labelSize });

  const all = [...base.seats, ...unionSeats, ...employerSeats];
  const pad = seatRadius * 1.6;
  const minX = Math.min(-R, ...all.map((s) => s.x)) - pad;
  const maxX = Math.max(R, ...all.map((s) => s.x)) + pad;
  const minY = Math.min(-R, ...all.map((s) => s.y)) - pad;
  const maxY = Math.max(0, labels.length ? labelY + labelSize * 0.4 : 0, ...all.map((s) => s.y)) + pad;
  return {
    seats: all,
    seatRadius,
    viewBox: { x: minX, y: minY, w: maxX - minX, h: maxY - minY },
    features: base.features,
    labels,
  };
}

const r3 = (v: number) => Math.round(v * 1000) / 1000 || 0;

/** Round so server and browser render identical numbers (avoids hydration mismatches). */
function tidy(l: ChamberLayout): ChamberLayout {
  return {
    seats: l.seats.map((s) => ({ x: r3(s.x), y: r3(s.y) })),
    seatRadius: r3(l.seatRadius),
    viewBox: { x: r3(l.viewBox.x), y: r3(l.viewBox.y), w: r3(l.viewBox.w), h: r3(l.viewBox.h) },
    features: l.features.map((f) => ({ ...f, x: r3(f.x), y: r3(f.y), w: r3(f.w), h: r3(f.h) })),
    ...(l.labels ? { labels: l.labels.map((t) => ({ ...t, x: r3(t.x), y: r3(t.y), size: r3(t.size) })) } : {}),
  };
}

export function chamberLayout(
  n: number,
  shape: ChamberShape,
  rows = 0,
  govSeats = 0,
  corp?: CorporateLayoutInput,
): ChamberLayout {
  const count = Math.max(0, Math.floor(n));
  if (shape === "corporatist") return tidy(corporatist(count, rows, corp ?? { unions: 0, employers: 0 }));
  if (shape === "classroom") return tidy(classroom(count, rows));
  if (shape === "westminster") return tidy(westminster(count, govSeats, rows));
  return tidy(radial(count, shape, rows));
}

export const SHAPE_LABELS: Record<ChamberShape, { label: string; hint: string }> = {
  hemicycle: { label: "Hemicycle", hint: "Semicircle, like most of Europe" },
  horseshoe: { label: "Horseshoe", hint: "Wide arc, like Australia's Senate" },
  circle: { label: "Circle", hint: "Almost closed ring of seats" },
  westminster: { label: "Westminster", hint: "Government faces opposition" },
  classroom: { label: "Classroom", hint: "Rows facing the podium" },
  corporatist: { label: "Corporatist", hint: "Hemicycle with union and employer blocs" },
};
