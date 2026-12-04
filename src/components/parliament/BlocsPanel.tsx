import { useState } from "react";
import { Check, Pencil, Plus, Trash2, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { IdeologyPicker } from "@/components/parliament/IdeologyPicker";
import { blocMemberRole, setBlocRole, toggleBlocMember, type BlocMemberRole } from "@/lib/parliament/blocs";
import type { DerivedParliament } from "@/lib/parliament/derive";
import { randomColor, uid } from "@/lib/parliament/names";
import type { Bloc, Parliament } from "@/lib/parliament/types";

interface Props {
  parl: Parliament;
  derived: DerivedParliament;
  onSave: (bloc: Bloc) => void;
  onRemove: (id: string) => void;
  onViewMode: (mode: "parties" | "blocs") => void;
}

export function BlocsPanel({ parl, derived, onSave, onRemove, onViewMode }: Props) {
  const [editing, setEditing] = useState<Bloc | null>(null);
  const sorted = [...derived.parties].sort((a, b) => a.score - b.score);
  const blocOf = new Map(parl.blocs.flatMap((b) => b.partyIds.map((id) => [id, b] as const)));

  const startNew = () =>
    setEditing({ id: uid(), name: `Bloc ${parl.blocs.length + 1}`, color: randomColor(), ideologies: [], partyIds: [], leaderId: null, roles: {} });

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Users className="h-4 w-4 text-primary" />
        <h3 className="font-display text-lg font-semibold">Blocs</h3>
        <div className="ml-auto flex gap-2">
          {parl.blocs.length > 0 && (
            <Button variant="outline" size="sm" onClick={() => onViewMode(parl.viewMode === "blocs" ? "parties" : "blocs")}>
              {parl.viewMode === "blocs" ? "Show parties" : "Show blocs in chamber"}
            </Button>
          )}
          <Button size="sm" onClick={startNew}><Plus /> New bloc</Button>
        </div>
      </div>
      <p className="text-xs text-muted-foreground">
        Group parties into alliances with their own name, colour and ideology. In bloc view the chamber colours seats by bloc; parties outside any bloc still show as themselves.
      </p>

      {parl.blocs.length === 0 && !editing && (
        <div className="rounded-xl border border-dashed border-border p-5 text-center text-sm text-muted-foreground">No blocs yet.</div>
      )}

      <ul className="space-y-2">
        {parl.blocs.map((b) => {
          const members = sorted.filter((p) => b.partyIds.includes(p.id));
          const seats = members.reduce((s, p) => s + p.effectiveSeats, 0);
          return (
            <li key={b.id} className="relative overflow-hidden rounded-xl border border-border bg-card p-3 pl-4">
              <span className="absolute inset-y-0 left-0 w-1.5" style={{ background: b.color }} />
              <div className="flex items-start gap-3">
                <div className="min-w-0 flex-1">
                  <div className="font-display font-semibold leading-tight">{b.name || "Unnamed bloc"}</div>
                  {b.ideologies.length > 0 && <div className="text-xs font-medium text-primary">{b.ideologies.join(", ")}</div>}
                  <div className="mt-1 flex flex-wrap gap-x-2 gap-y-0.5 text-[0.7rem] text-muted-foreground">
                    {members.length ? members.map((m) => (
                      <span key={m.id} className="inline-flex items-center gap-1">
                        <span className="h-2 w-2 rounded-full" style={{ background: m.color }} />
                        {m.abbreviation}
                        <span className="text-[0.6rem]">({blocMemberRole(b, m.id) === "leader" ? "leader" : blocMemberRole(b, m.id)})</span>
                      </span>
                    )) : "No parties"}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-xl font-semibold leading-none">{seats}</div>
                  <div className="font-mono text-[0.65rem] text-muted-foreground">{seats >= derived.majority ? "majority" : `${derived.majority - seats} short`}</div>
                </div>
              </div>
              <div className="mt-2 flex gap-1">
                <Button variant="ghost" size="sm" onClick={() => setEditing({ ...b, partyIds: [...b.partyIds] })}><Pencil /> Edit</Button>
                <Button variant="ghost" size="sm" onClick={() => onRemove(b.id)}><Trash2 /> Delete</Button>
              </div>
            </li>
          );
        })}
      </ul>

      {editing && (
        <div className="space-y-3 rounded-xl border border-primary/40 bg-card p-4">
          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <div className="grid gap-1.5">
              <Label htmlFor="bloc-name">Bloc name</Label>
              <Input id="bloc-name" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} placeholder="e.g. Popular Front" />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="bloc-color">Colour</Label>
              <input
                id="bloc-color"
                type="color"
                value={editing.color}
                onChange={(e) => setEditing({ ...editing, color: e.target.value })}
                className="h-10 w-16 cursor-pointer rounded-md border border-input bg-transparent p-1"
              />
            </div>
          </div>
          <div className="grid gap-1.5">
            <Label>Ideologies · {editing.ideologies.length}</Label>
            <IdeologyPicker ideologies={editing.ideologies} onChange={(ideologies) => setEditing({ ...editing, ideologies })} />
          </div>
          <div>
            <div className="eyebrow mb-2">Member parties</div>
            <div className="flex flex-wrap gap-2">
              {sorted.map((p) => {
                const on = editing.partyIds.includes(p.id);
                const other = blocOf.get(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    data-active={on}
                    onClick={() => setEditing(toggleBlocMember(editing, p.id))}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-sm transition-all data-[active=true]:border-foreground data-[active=true]:shadow-lift"
                    title={other && other.id !== editing.id ? `Currently in ${other.name}` : undefined}
                  >
                    <span className="h-3 w-3 rounded-full" style={{ background: p.color }} />
                    <span className="font-medium">{p.abbreviation}</span>
                    <span className="font-mono text-xs text-muted-foreground">{p.effectiveSeats}</span>
                    {on && <Check className="h-3.5 w-3.5" />}
                    {!on && other && other.id !== editing.id && <span className="text-[0.6rem] text-muted-foreground">({other.name})</span>}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-[0.68rem] text-muted-foreground">A party can be in one bloc at a time; adding it here moves it out of its old bloc.</p>
          </div>
          {editing.partyIds.length > 0 && (
            <div>
              <div className="eyebrow mb-2">Roles inside the bloc</div>
              <ul className="space-y-2">
                {editing.partyIds.map((id) => {
                  const party = sorted.find((p) => p.id === id);
                  if (!party) return null;
                  const role = blocMemberRole(editing, id);
                  return (
                    <li key={id} className="flex items-center gap-2 rounded-lg border border-border bg-background p-2">
                      <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: party.color }} />
                      <span className="min-w-0 flex-1 truncate text-sm font-medium">{party.name}</span>
                      <Select value={role} onValueChange={(value) => setEditing(setBlocRole(editing, id, value as BlocMemberRole))}>
                        <SelectTrigger className="h-8 w-36" aria-label={`${party.name} role`}><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="leader">Bloc leader</SelectItem>
                          <SelectItem value="junior">Junior partner</SelectItem>
                          <SelectItem value="minor">Minor partner</SelectItem>
                        </SelectContent>
                      </Select>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          <div className="flex gap-2">
            <Button
              onClick={() => {
                onSave(editing);
                setEditing(null);
              }}
            >
              Save bloc
            </Button>
            <Button variant="ghost" onClick={() => setEditing(null)}>Cancel</Button>
          </div>
        </div>
      )}
    </div>
  );
}
