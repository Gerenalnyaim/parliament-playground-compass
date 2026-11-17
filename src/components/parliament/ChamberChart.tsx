import { forwardRef, useMemo } from "react";

import { chamberLayout } from "@/lib/parliament/layout";
import type { DerivedParliament } from "@/lib/parliament/derive";
import type { ChamberShape } from "@/lib/parliament/types";
import { cn } from "@/lib/utils";

interface Props {
  derived: DerivedParliament;
  shape: ChamberShape;
  rows: number;
  highlight: string | null;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
  className?: string;
}

export const ChamberChart = forwardRef<SVGSVGElement, Props>(function ChamberChart(
  { derived, shape, rows, highlight, onHover, onSelect, className },
  ref,
) {
  const layout = useMemo(
    () => chamberLayout(derived.chamberSize, shape, rows, derived.govSeats),
    [derived.chamberSize, shape, rows, derived.govSeats],
  );

  const assignments = useMemo(() => {
    const out: { id: string | null; color: string; name: string }[] = [];
    for (const p of derived.seating) {
      for (let i = 0; i < p.effectiveSeats; i++) out.push({ id: p.id, color: p.color, name: p.name });
    }
    while (out.length < layout.seats.length) out.push({ id: null, color: "var(--seat-empty)", name: "Vacant seat" });
    return out;
  }, [derived.seating, layout.seats.length]);

  const { x, y, w, h } = layout.viewBox;
  const r = layout.seatRadius;
  const animate = layout.seats.length <= 800;

  return (
    <svg
      ref={ref}
      viewBox={`${x} ${y} ${w} ${h}`}
      className={cn("h-auto w-full select-none", className)}
      role="img"
      aria-label={`Parliament diagram with ${derived.chamberSize} seats`}
      onMouseLeave={() => onHover(null)}
    >
      {layout.features.map((f, i) => (
        <rect
          key={i}
          x={f.x}
          y={f.y}
          width={f.w}
          height={f.h}
          rx={Math.min(f.w, f.h) * 0.25}
          fill={f.type === "table" ? "var(--brass)" : "var(--primary)"}
          opacity={f.type === "table" ? 0.35 : 0.85}
        />
      ))}
      {layout.seats.map((s, i) => {
        const a = assignments[i] ?? { id: null, color: "var(--seat-empty)", name: "Vacant seat" };
        const dim = highlight && a.id !== highlight;
        return (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r={r}
            fill={a.color}
            stroke="var(--card)"
            strokeWidth={r * 0.12}
            className={cn("seat cursor-pointer", animate && "animate-seat-in")}
            style={{
              opacity: dim ? 0.18 : 1,
              animationDelay: animate ? `${Math.min(i * 1.2, 600)}ms` : undefined,
            }}
            onMouseEnter={() => onHover(a.id)}
            onClick={() => a.id && onSelect(a.id)}
          >
            <title>{a.name}</title>
          </circle>
        );
      })}
    </svg>
  );
});
