import { useState } from "react";
import { ChevronDown, ChevronUp, ClipboardPaste, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { DerivedParliament } from "@/lib/parliament/derive";
import { abbreviate, randomColor } from "@/lib/parliament/names";
import { parsePartyList } from "@/lib/parliament/partylist";
import { makeParty } from "@/lib/parliament/presets";
import type { Parliament, Party } from "@/lib/parliament/types";

interface Props {
  parl: Parliament;
  derived: DerivedParliament;
  onChange: (id: string, patch: Partial<Party>) => void;
  onRemove: (id: string) => void;
  onMove: (id: string, dir: -1 | 1) => void;
  setParl: (p: Parliament) => void;
}

/** Quick spreadsheet-style party list, like an arch diagram input form. */
export function PartyTable({ parl, derived, onChange, onRemove, onMove, setParl }: Props) {
  const [pasteOpen, setPasteOpen] = useState(false);
  const [text, setText] = useState("");
  const votes = parl.seatMode === "votes";
  const seatsById = new Map(derived.parties.map((p) => [p.id, p.electedSeats]));

  const addRow = () =>
    setParl({ ...parl, parties: [...parl.parties, makeParty({ name: `Party ${parl.parties.length + 1}`, color: randomColor(), seats: 1, votes: 1 })] });

  const applyPaste = (replace: boolean) => {
    const rows = parsePartyList(text);
    if (!rows.length) {
      toast.error("No parties found. Use one line per party: Name, seats, #colour");
      return;
    }
    const parties = rows.map((r) =>
      makeParty({
        name: r.name,
        abbreviation: r.abbreviation ?? abbreviate(r.name),
        color: r.color ?? randomColor(),
        seats: r.seats,
        votes: r.seats,
      }),
    );
    const listed = parties.reduce((s, p) => s + p.seats, 0);
    const kept = replace ? [] : parl.parties;
    const keptSeats = kept.reduce((s, p) => s + p.seats, 0);
    setParl({
      ...parl,
      seatMode: "manual",
      sortMode: replace ? "custom" : parl.sortMode,
      totalSeats: Math.max(parl.totalSeats, keptSeats + listed),
      parties: [...kept, ...parties],
      coalition: replace ? [] : parl.coalition,
      blocs: replace ? [] : parl.blocs,
    });
    setText("");
    setPasteOpen(false);
    toast.success(`${replace ? "Replaced with" : "Added"} ${parties.length} parties`);
  };

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <table className="w-full min-w-[520px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-[0.68rem] uppercase tracking-wider text-muted-foreground">
              <th className="w-10 px-2 py-2">Colour</th>
              <th className="px-2 py-2">Party name</th>
              <th className="w-24 px-2 py-2">Short</th>
              <th className="w-24 px-2 py-2">{votes ? "Votes %" : "Seats"}</th>
              <th className="w-28 px-2 py-2" />
            </tr>
          </thead>
          <tbody>
            {parl.parties.map((p, i) => (
              <tr key={p.id} className="border-b border-border last:border-0">
                <td className="px-2 py-1.5">
                  <input
                    type="color"
                    aria-label={`Colour of ${p.name}`}
                    value={p.color}
                    onChange={(e) => onChange(p.id, { color: e.target.value })}
                    className="h-8 w-8 cursor-pointer rounded border border-border bg-transparent p-0.5"
                  />
                </td>
                <td className="px-2 py-1.5">
                  <Input aria-label="Party name" value={p.name} onChange={(e) => onChange(p.id, { name: e.target.value })} className="h-8" />
                </td>
                <td className="px-2 py-1.5">
                  <Input aria-label="Abbreviation" value={p.abbreviation} maxLength={10} onChange={(e) => onChange(p.id, { abbreviation: e.target.value })} className="h-8 font-mono" />
                </td>
                <td className="px-2 py-1.5">
                  <Input
                    aria-label={votes ? "Vote share" : "Seats"}
                    type="number"
                    min={0}
                    step={votes ? 0.1 : 1}
                    value={votes ? p.votes : p.seats}
                    onChange={(e) => {
                      const v = Math.max(0, Number(e.target.value) || 0);
                      onChange(p.id, votes ? { votes: v } : { seats: Math.floor(v) });
                    }}
                    className="h-8 font-mono"
                  />
                  {votes && <div className="mt-0.5 font-mono text-[0.65rem] text-muted-foreground">{seatsById.get(p.id) ?? 0} seats</div>}
                </td>
                <td className="px-2 py-1.5">
                  <div className="flex justify-end gap-0.5">
                    <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="Move up" disabled={i === 0} onClick={() => onMove(p.id, -1)}><ChevronUp /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="Move down" disabled={i === parl.parties.length - 1} onClick={() => onMove(p.id, 1)}><ChevronDown /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8" aria-label={`Delete ${p.name}`} onClick={() => onRemove(p.id)}><Trash2 /></Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" onClick={addRow}><Plus /> Add row</Button>
        <Button variant="outline" onClick={() => setPasteOpen((o) => !o)}><ClipboardPaste /> Paste a list</Button>
        <span className="ml-auto font-mono text-xs text-muted-foreground">
          {derived.allocated} / {parl.totalSeats} seats filled
        </span>
      </div>
      {pasteOpen && (
        <div className="space-y-2 rounded-xl border border-border bg-card p-3">
          <p className="text-xs text-muted-foreground">
            One party per line: <span className="font-mono">Name, seats, #colour, short name</span>. Commas, semicolons or tabs all work, so you can paste from a spreadsheet.
          </p>
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={6}
            className="font-mono text-xs"
            placeholder={"Social Democrats, 107, #e8112d, S\nModerate Party, 68, #52bdec, M\nGreen Party, 18, #83cf39"}
          />
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => applyPaste(false)}>Add to list</Button>
            <Button variant="outline" onClick={() => applyPaste(true)}>Replace all parties</Button>
          </div>
        </div>
      )}
    </div>
  );
}
