import { useRef, useState } from "react";

import { cn } from "@/lib/utils";
import type { CompassLabels, CompassPoint } from "@/lib/parliament/types";

export interface CompassDot {
  id: string;
  label: string;
  color: string;
  point: CompassPoint;
  size?: number;
  manual?: boolean;
}

interface Props {
  dots: CompassDot[];
  onMove?: (id: string, point: CompassPoint) => void;
  onSelect?: (id: string) => void;
  highlight?: string | null;
  compact?: boolean;
  labels?: Pick<CompassLabels, "left" | "right" | "top" | "bottom">;
  className?: string;
}

const S = 200; // svg units, compass spans -100..100

export function PoliticalCompass({ dots, onMove, onSelect, highlight, compact, labels, className }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [dragging, setDragging] = useState<string | null>(null);

  const toPoint = (clientX: number, clientY: number): CompassPoint => {
    const rect = svgRef.current!.getBoundingClientRect();
    const pad = compact ? 6 : 22;
    const scale = rect.width / (S + pad * 2);
    const sx = (clientX - rect.left) / scale - pad - S / 2;
    const sy = (clientY - rect.top) / scale - pad - S / 2;
    const clamp = (v: number) => Math.max(-10, Math.min(10, Math.round(v * 10) / 10));
    return { x: clamp(sx / 10), y: clamp(-sy / 10) };
  };

  const pad = compact ? 6 : 22;
  const grid = Array.from({ length: 21 }, (_, i) => -100 + i * 10);
  const sorted = [...dots].sort((a, b) => (b.size ?? 1) - (a.size ?? 1));

  return (
    <svg
      ref={svgRef}
      viewBox={`${-S / 2 - pad} ${-S / 2 - pad} ${S + pad * 2} ${S + pad * 2}`}
      className={cn("h-auto w-full touch-none select-none", className)}
      onPointerMove={(e) => {
        if (!dragging || !onMove) return;
        onMove(dragging, toPoint(e.clientX, e.clientY));
      }}
      onPointerUp={() => setDragging(null)}
      onPointerLeave={() => setDragging(null)}
      role="img"
      aria-label="Political compass"
    >
      <rect x={-100} y={-100} width={100} height={100} fill="var(--q-auth-left)" />
      <rect x={0} y={-100} width={100} height={100} fill="var(--q-auth-right)" />
      <rect x={-100} y={0} width={100} height={100} fill="var(--q-lib-left)" />
      <rect x={0} y={0} width={100} height={100} fill="var(--q-lib-right)" />
      {grid.map((g) => (
        <g key={g} stroke="var(--ink)" strokeOpacity={0.09} strokeWidth={0.4}>
          <line x1={g} y1={-100} x2={g} y2={100} />
          <line x1={-100} y1={g} x2={100} y2={g} />
        </g>
      ))}
      <line x1={-100} y1={0} x2={100} y2={0} stroke="var(--ink)" strokeWidth={1.1} />
      <line x1={0} y1={-100} x2={0} y2={100} stroke="var(--ink)" strokeWidth={1.1} />
      <rect x={-100} y={-100} width={200} height={200} fill="none" stroke="var(--ink)" strokeWidth={1.2} />

      {!compact && (
        <g fontFamily="var(--font-mono)" fontSize={6.5} fill="var(--ink)" letterSpacing={0.8} textAnchor="middle">
          <text x={0} y={-106}>{(labels?.top ?? "Authoritarian").toUpperCase()}</text>
          <text x={0} y={112}>{(labels?.bottom ?? "Libertarian").toUpperCase()}</text>
          <text x={-106} y={0} transform="rotate(-90 -106 0)">{(labels?.left ?? "Left").toUpperCase()}</text>
          <text x={106} y={0} transform="rotate(90 106 0)">{(labels?.right ?? "Right").toUpperCase()}</text>
        </g>
      )}

      {sorted.map((d) => {
        const cx = d.point.x * 10;
        const cy = -d.point.y * 10;
        const r = compact ? 7 : 3.5 + (d.size ?? 0.2) * 7;
        const dim = highlight && highlight !== d.id;
        return (
          <g
            key={d.id}
            className={cn(onMove ? "cursor-grab" : "cursor-pointer", dragging === d.id && "cursor-grabbing")}
            style={{ opacity: dim ? 0.3 : 1, transition: "opacity 150ms" }}
            onPointerDown={(e) => {
              if (!onMove) return;
              (e.target as Element).setPointerCapture?.(e.pointerId);
              setDragging(d.id);
            }}
            onClick={() => onSelect?.(d.id)}
          >
            <circle cx={cx} cy={cy} r={r + 1.4} fill="var(--card)" />
            <circle cx={cx} cy={cy} r={r} fill={d.color} stroke="var(--ink)" strokeWidth={0.8} strokeDasharray={d.manual ? "1.5 1" : undefined} />
            {!compact && (
              <text
                x={cx}
                y={cy - r - 2.5}
                textAnchor="middle"
                fontSize={5.5}
                fontWeight={600}
                fontFamily="var(--font-sans)"
                fill="var(--ink)"
                stroke="var(--card)"
                strokeWidth={1.6}
                paintOrder="stroke"
              >
                {d.label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
