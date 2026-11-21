import { Check, Crown, Wand2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { compatibility, minimalWinningCoalitions } from "@/lib/parliament/coalition";
import type { DerivedParliament } from "@/lib/parliament/derive";
import type { Parliament } from "@/lib/parliament/types";
import { cn } from "@/lib/utils";

interface Props {
  parl: Parliament;
  derived: DerivedParliament;
  onToggle: (id: string) => void;
  onSet: (ids: string[]) => void;
}

export function CoalitionPanel({ parl, derived, onToggle, onSet }: Props) {
  const members = derived.parties.filter((p) => p.inCoalition);
  const seats = derived.coalitionSeats;
  const hasMajority = seats >= derived.majority;
  const compat = compatibility(members.map((m) => ({ id: m.id, seats: m.effectiveSeats, point: m.point })));
  const suggestions = minimalWinningCoalitions(
    derived.parties.map((p) => ({ id: p.id, seats: p.effectiveSeats, point: p.point })),
    derived.majority,
  );
  const sorted = [...derived.parties].sort((a, b) => a.score - b.score);

  return (
    <div className="space-y-5">
      <div className="panel p-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <div className="eyebrow">Proposed government</div>
            <div className="mt-1 font-display text-3xl font-semibold">
              {seats}
              <span className="text-base font-normal text-muted-foreground"> / {derived.votingSeats} seats</span>
            </div>
          </div>
          <div
            className={cn(
              "rounded-full px-3 py-1 text-xs font-semibold",
              members.length === 0 ? "bg-muted text-muted-foreground" : hasMajority ? "bg-yes text-primary-foreground" : "bg-no text-primary-foreground",
            )}
          >
            {members.length === 0 ? "No parties selected" : hasMajority ? "Majority" : `${derived.majority - seats} short`}
          </div>
        </div>
        <SeatBar derived={derived} />
        {members.length > 1 && (
          <div className="mt-3 text-sm text-muted-foreground">
            Ideological compatibility <span className="font-mono font-semibold text-foreground">{compat}%</span>
          </div>
        )}
      </div>

      <div>
        <div className="eyebrow mb-2">Tap parties to join or leave</div>
        <div className="flex flex-wrap gap-2">
          {sorted.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onToggle(p.id)}
              data-active={p.inCoalition}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-sm transition-all data-[active=true]:border-foreground data-[active=true]:shadow-lift"
            >
              <span className="h-3 w-3 rounded-full" style={{ background: p.color }} />
              <span className="font-medium">{p.abbreviation}</span>
              <span className="font-mono text-xs text-muted-foreground">{p.effectiveSeats}</span>
              {p.inCoalition && <Check className="h-3.5 w-3.5" />}
            </button>
          ))}
        </div>
        {members.length > 0 && (
          <Button variant="ghost" size="sm" className="mt-2" onClick={() => onSet([])}>Clear government</Button>
        )}
      </div>

      <div>
        <div className="mb-2 flex items-center gap-2">
          <Wand2 className="h-4 w-4 text-primary" />
          <h3 className="font-display text-lg font-semibold">Possible majorities</h3>
        </div>
        <p className="mb-3 text-xs text-muted-foreground">
          Smallest groups where every party is needed, most ideologically compatible first.
        </p>
        {suggestions.length === 0 ? (
          <p className="text-sm text-muted-foreground">No combination of parties reaches {derived.majority} seats.</p>
        ) : (
          <ul className="space-y-2">
            {suggestions.map((s) => {
              const ms = sorted.filter((p) => s.ids.includes(p.id));
              const largest = [...ms].sort((a, b) => b.effectiveSeats - a.effectiveSeats)[0];
              return (
                <li key={s.ids.join()} className="flex items-center gap-3 rounded-xl border border-border bg-card p-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {ms.map((m) => (
                        <span key={m.id} className="inline-flex items-center gap-1 text-sm font-medium">
                          <span className="h-2.5 w-2.5 rounded-full" style={{ background: m.color }} />
                          {m.abbreviation}
                          {m.id === largest?.id && <Crown className="h-3 w-3 text-brass" />}
                        </span>
                      ))}
                    </div>
                    <div className="mt-0.5 font-mono text-xs text-muted-foreground">
                      {s.seats} seats · {compatibility(ms.map((m) => ({ id: m.id, seats: m.effectiveSeats, point: m.point })))}% compatible
                    </div>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => onSet(s.ids)}>Form</Button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

export function SeatBar({ derived }: { derived: DerivedParliament }) {
  const total = Math.max(derived.votingSeats, derived.chamberSize, 1);
  const parties = [...derived.parties]
    .filter((p) => p.effectiveSeats > 0)
    .sort((a, b) => Number(b.inCoalition) - Number(a.inCoalition) || a.score - b.score);
  const majorityPct = (derived.majority / total) * 100;
  return (
    <div className="relative mt-4">
      <div className="flex h-4 overflow-hidden rounded-sm bg-seat-empty">
        {parties.map((p) => (
          <div
            key={p.id}
            title={`${p.name}: ${p.effectiveSeats}`}
            style={{ width: `${(p.effectiveSeats / total) * 100}%`, background: p.color, opacity: p.inCoalition || !derived.coalitionSeats ? 1 : 0.25 }}
            className="h-full transition-all"
          />
        ))}
      </div>
      <div className="absolute -top-1.5 h-7 w-0.5 bg-foreground" style={{ left: `${majorityPct}%` }} />
      <div className="relative mt-1.5 h-4">
        <span
          className="absolute -translate-x-1/2 whitespace-nowrap font-mono text-[0.65rem] text-muted-foreground"
          style={{ left: `${Math.min(88, Math.max(12, majorityPct))}%` }}
        >
          majority {derived.majority}
        </span>
      </div>
    </div>
  );
}
