import { ChevronDown, ChevronUp, Dices, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PartyHeading } from "@/components/parliament/PartyHeading";
import type { DerivedParliament } from "@/lib/parliament/derive";
import type { Parliament } from "@/lib/parliament/types";
import { cn } from "@/lib/utils";

interface Props {
  parl: Parliament;
  derived: DerivedParliament;
  highlight: string | null;
  onHover: (id: string | null) => void;
  onEdit: (id: string) => void;
  onAdd: () => void;
  onAddRandom: () => void;
  onMove: (id: string, dir: -1 | 1) => void;
}

export function PartyList({ parl, derived, highlight, onHover, onEdit, onAdd, onAddRandom, onMove }: Props) {
  const totalVotes = parl.parties.reduce((s, p) => s + p.votes, 0);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button onClick={onAdd}><Plus /> Add party</Button>
        <Button variant="outline" onClick={onAddRandom}><Dices /> Random party</Button>
      </div>
      {derived.parties.length === 0 && (
        <div className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
          The chamber is empty. Add your first party to start filling seats.
        </div>
      )}
      <ul className="space-y-2">
        {derived.parties.map((p, idx) => {
          const share = derived.votingSeats ? (p.effectiveSeats / derived.votingSeats) * 100 : 0;
          const belowThreshold =
            parl.seatMode === "votes" && totalVotes > 0 && (p.votes / totalVotes) * 100 < parl.threshold;
          return (
            <li
              key={p.id}
              onMouseEnter={() => onHover(p.id)}
              onMouseLeave={() => onHover(null)}
              className={cn(
                "group relative flex items-stretch gap-3 overflow-hidden rounded-xl border border-border bg-card p-3 pl-4 transition-shadow hover:shadow-lift",
                highlight === p.id && "shadow-lift",
              )}
            >
              <span className="absolute inset-y-0 left-0 w-1.5" style={{ background: p.color }} />
              <button type="button" className="min-w-0 flex-1 text-left" onClick={() => onEdit(p.id)}>
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-[0.68rem] font-semibold text-muted-foreground">{p.abbreviation}</span>
                  {p.inCoalition && (
                    <span className="rounded-sm bg-accent px-1.5 py-px text-[0.6rem] font-semibold uppercase tracking-wider text-accent-foreground">
                      Government
                    </span>
                  )}
                  {belowThreshold && (
                    <span className="rounded-sm bg-muted px-1.5 py-px text-[0.6rem] font-semibold uppercase tracking-wider text-muted-foreground">
                      Below threshold
                    </span>
                  )}
                </div>
                <PartyHeading name={p.name} spectrumLabel={p.spectrumLabel} ideologies={p.ideologies} />
                {(p.leader || p.members > 0) && (
                  <div className="mt-1 text-[0.68rem] text-muted-foreground">
                    {[p.leader && `Led by ${p.leader}`, p.members > 0 && `${formatCount(p.members)} members`].filter(Boolean).join(" · ")}
                  </div>
                )}
              </button>
              <div className="flex shrink-0 flex-col items-end justify-between">
                <div className="text-right">
                  <div className="font-mono text-2xl font-semibold leading-none">{p.effectiveSeats}</div>
                  <div className="mt-1 font-mono text-[0.68rem] text-muted-foreground">
                    {parl.seatMode === "votes" ? `${p.votes.toFixed(1)}% votes` : `${share.toFixed(1)}%`}
                  </div>
                  {parl.voters > 0 && totalVotes > 0 && (
                    <div className="font-mono text-[0.62rem] text-muted-foreground">
                      ≈ {formatCount(Math.round((p.votes / totalVotes) * parl.voters))} votes
                    </div>
                  )}
                  {p.corporateSeats > 0 && (
                    <div className="font-mono text-[0.62rem] text-muted-foreground">incl. {p.corporateSeats} union/employer</div>
                  )}
                </div>
                <div className="flex gap-0.5 opacity-60 transition-opacity group-hover:opacity-100">
                  <Button variant="ghost" size="icon" className="h-7 w-7" aria-label="Move up" disabled={idx === 0} onClick={() => onMove(p.id, -1)}>
                    <ChevronUp />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7" aria-label="Move down" disabled={idx === derived.parties.length - 1} onClick={() => onMove(p.id, 1)}>
                    <ChevronDown />
                  </Button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1)}M`;
  if (n >= 10_000) return `${Math.round(n / 1000)}k`;
  return n.toLocaleString("en-US");
}
