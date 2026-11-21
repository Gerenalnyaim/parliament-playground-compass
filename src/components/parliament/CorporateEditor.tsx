import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { DerivedParliament } from "@/lib/parliament/derive";
import type { CorporateGroup, Parliament } from "@/lib/parliament/types";

interface Props {
  parl: Parliament;
  derived: DerivedParliament;
  update: (patch: Partial<Parliament>) => void;
}

/** Seats and party affiliations of the union and employer blocks in the corporatist chamber. */
export function CorporateEditor({ parl, derived, update }: Props) {
  const sorted = [...derived.parties].sort((a, b) => a.score - b.score);
  const setGroup = (key: "unions" | "employers", g: CorporateGroup) =>
    update({ corporate: { ...parl.corporate, [key]: g } });

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {(["unions", "employers"] as const).map((key) => {
        const g = parl.corporate[key];
        const d = derived.corporate?.[key];
        const affiliated = Object.values(g.affiliations).reduce((s, v) => s + (v || 0), 0);
        const over = affiliated > g.seats;
        return (
          <div key={key} className="space-y-3 rounded-xl border border-border bg-card p-3">
            <div className="grid grid-cols-[1fr_6rem] gap-2">
              <div className="grid gap-1">
                <Label htmlFor={`${key}-label`} className="text-xs">{key === "unions" ? "Left block name" : "Right block name"}</Label>
                <Input
                  id={`${key}-label`}
                  value={g.label}
                  placeholder={key === "unions" ? "Unions" : "Employers"}
                  onChange={(e) => setGroup(key, { ...g, label: e.target.value })}
                />
              </div>
              <div className="grid gap-1">
                <Label htmlFor={`${key}-seats`} className="text-xs">Seats</Label>
                <Input
                  id={`${key}-seats`}
                  type="number"
                  min={0}
                  max={2000}
                  className="font-mono"
                  value={g.seats}
                  onChange={(e) => setGroup(key, { ...g, seats: Math.min(2000, Math.max(0, Math.floor(Number(e.target.value) || 0))) })}
                />
              </div>
            </div>
            <div>
              <div className="eyebrow mb-1.5">Party affiliations</div>
              <ul className="max-h-64 space-y-1 overflow-y-auto pr-1">
                {sorted.map((p) => (
                  <li key={p.id} className="flex items-center gap-2">
                    <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: p.color }} />
                    <span className="min-w-0 flex-1 truncate text-sm">{p.abbreviation} <span className="text-xs text-muted-foreground">{p.name}</span></span>
                    <Input
                      aria-label={`${g.label || key} seats affiliated with ${p.name}`}
                      type="number"
                      min={0}
                      className="h-8 w-20 font-mono"
                      value={g.affiliations[p.id] ?? 0}
                      onChange={(e) =>
                        setGroup(key, {
                          ...g,
                          affiliations: { ...g.affiliations, [p.id]: Math.max(0, Math.floor(Number(e.target.value) || 0)) },
                        })
                      }
                    />
                  </li>
                ))}
              </ul>
              <div className={`mt-2 font-mono text-xs ${over ? "text-destructive" : "text-muted-foreground"}`}>
                {over
                  ? `${affiliated - g.seats} more affiliated than seats — extra are ignored`
                  : `${d?.unaffiliated ?? g.seats - affiliated} seats without a party`}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
