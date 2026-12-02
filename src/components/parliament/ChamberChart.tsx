import { forwardRef, useMemo } from "react";

import { chamberLayout } from "@/lib/parliament/layout";
import type { DerivedParliament } from "@/lib/parliament/derive";
import { VACANT_COLOR, isSeatDimmed, seatAssignments } from "@/lib/parliament/seating";
import type { Bloc, ChamberShape } from "@/lib/parliament/types";
import { cn } from "@/lib/utils";

interface Props {
  derived: DerivedParliament;
  blocs: Bloc[];
  coalition: string[];
  shape: ChamberShape;
  rows: number;
  /** Party or bloc id that is hovered or focused. */
  active: string | null;
  onHover: (id: string | null) => void;
  /** Called with the party/bloc id of a clicked seat, or null for an empty seat / background. */
  onSeatClick: (id: string | null) => void;
  className?: string;
}

export const ChamberChart = forwardRef<SVGSVGElement, Props>(function ChamberChart(
  { derived, blocs, coalition, shape, rows, active, onHover, onSeatClick, className },
  ref,
) {
  const corp = derived.corporate;
  const layout = useMemo(
    () =>
      chamberLayout(
        derived.chamberSize,
        shape,
        rows,
        derived.govSeats,
        corp
          ? {
              unions: corp.unions.seats,
              employers: corp.employers.seats,
              unionsLabel: corp.unions.label,
              employersLabel: corp.employers.label,
            }
          : undefined,
      ),
    [derived.chamberSize, shape, rows, derived.govSeats, corp],
  );

  const assignments = useMemo(() => seatAssignments(derived, blocs), [derived, blocs]);

  const { x, y, w, h } = layout.viewBox;
  const r = layout.seatRadius;
  const animate = layout.seats.length <= 800;

  return (
    <svg
      ref={ref}
      viewBox={`${x} ${y} ${w} ${h}`}
      className={cn("h-auto w-full select-none", className)}
      role="img"
      aria-label={`Parliament diagram with ${derived.votingSeats} seats`}
      onMouseLeave={() => onHover(null)}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onHover(null);
          onSeatClick(null);
        }
      }}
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
          className="cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            onHover(null);
            onSeatClick(null);
          }}
        />
      ))}
      {layout.labels?.map((l) => (
        <text
          key={l.text + l.x}
          x={l.x}
          y={l.y}
          textAnchor="middle"
          fontSize={l.size}
          fontFamily="var(--font-display)"
          fontWeight={600}
          letterSpacing={l.size * 0.12}
          fill="var(--foreground)"
        >
          {l.text}
        </text>
      ))}
      {layout.seats.map((s, i) => {
        const a = assignments[i] ?? { partyId: null, unitId: null, color: VACANT_COLOR, name: "Vacant seat" };
        const dim = isSeatDimmed(a, active, coalition);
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
              opacity: dim ? 0.16 : 1,
              animationDelay: animate ? `${Math.min(i * 1.2, 600)}ms` : undefined,
            }}
            onPointerEnter={(e) => {
              if (e.pointerType !== "touch") onHover(a.unitId);
            }}
            onClick={(e) => {
              e.stopPropagation();
              onHover(null);
              onSeatClick(a.unitId);
            }}
          >
            <title>{a.name}</title>
          </circle>
        );
      })}
    </svg>
  );
});
