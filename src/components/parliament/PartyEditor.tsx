import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Copy, Dices, GripVertical, RotateCcw, Search, Sparkles, Trash2, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { PoliticalCompass } from "@/components/parliament/PoliticalCompass";
import { PartyHeading } from "@/components/parliament/PartyHeading";
import { ISSUES, profile } from "@/lib/parliament/issues";
import { IDEOLOGIES, IDEOLOGY_BY_NAME, IDEOLOGY_GROUPS } from "@/lib/parliament/ideologies";
import {
  MAX_SPECTRUM_SPAN,
  autoCompass,
  clampSpectrumRange,
  partySpectrum,
  quadrantName,
  resolveLabels,
} from "@/lib/parliament/compass";
import { moveItem } from "@/lib/parliament/ideology-order";
import type { DerivedParty } from "@/lib/parliament/derive";
import { abbreviate } from "@/lib/parliament/names";
import type { Parliament, Party } from "@/lib/parliament/types";

const SWATCHES = ["#c1121f", "#e5383b", "#f46036", "#f4a261", "#ffb703", "#dddd00", "#83cf39", "#4f9d3a", "#1b998b", "#52bdec", "#3a86ff", "#006ab3", "#023e8a", "#1d3557", "#be3075", "#6d597a", "#7f5539", "#151518"];

interface Props {
  party: DerivedParty | null;
  parl: Parliament;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChange: (id: string, patch: Partial<Party>) => void;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
}

export function PartyEditor({ party, parl, open, onOpenChange, onChange, onDelete, onDuplicate }: Props) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full overflow-y-auto p-0 sm:max-w-xl">
        {party && (
          <EditorBody
            key={party.id}
            party={party}
            parl={parl}
            onChange={(patch) => onChange(party.id, patch)}
            onDelete={() => {
              onDelete(party.id);
              onOpenChange(false);
            }}
            onDuplicate={() => onDuplicate(party.id)}
          />
        )}
      </SheetContent>
    </Sheet>
  );
}

function Section({ title, children, aside }: { title: string; children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <section className="border-t border-border px-5 py-5 sm:px-6">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="eyebrow">{title}</h3>
        {aside}
      </div>
      {children}
    </section>
  );
}

function EditorBody({
  party,
  parl,
  onChange,
  onDelete,
  onDuplicate,
}: {
  party: DerivedParty;
  parl: Parliament;
  onChange: (patch: Partial<Party>) => void;
  onDelete: () => void;
  onDuplicate: () => void;
}) {
  const [query, setQuery] = useState("");
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const range = partySpectrum(party);
  const SPECTRUM = resolveLabels(parl.labels).spectrum;
  const moveIdeology = (from: number, to: number) => onChange({ ideologies: moveItem(party.ideologies, from, to) });

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return IDEOLOGY_GROUPS.map((g) => ({
      group: g,
      items: IDEOLOGIES.filter((i) => i.group === g && (!q || i.name.toLowerCase().includes(q))),
    })).filter((g) => g.items.length);
  }, [query]);

  const toggleIdeology = (name: string) =>
    onChange({
      ideologies: party.ideologies.includes(name)
        ? party.ideologies.filter((i) => i !== name)
        : [...party.ideologies, name],
    });

  const suggestFromIdeologies = () => {
    const known = party.ideologies.flatMap((n) => {
      const found = IDEOLOGY_BY_NAME[n];
      return found ? [found] : [];
    });
    if (!known.length) return;
    const e = known.reduce((a, i) => a + i.e, 0) / known.length;
    const s = known.reduce((a, i) => a + i.s, 0) / known.length;
    onChange({ positions: profile(Math.round(e * 10), Math.round(s * 10)), compassMode: "auto" });
  };

  const randomise = () => {
    const pos: Record<string, number> = {};
    const e = Math.random() * 180 - 90;
    const s = Math.random() * 180 - 90;
    for (const i of ISSUES) {
      const b = i.axis === "economic" ? e : s;
      pos[i.id] = Math.round(Math.max(-100, Math.min(100, b + (Math.random() * 60 - 30))) / 5) * 5;
    }
    onChange({ positions: pos, compassMode: "auto" });
  };

  const auto = autoCompass(party.positions);

  return (
    <div className="pb-10">
      <div className="sticky top-0 z-10 border-b border-border bg-card/95 px-5 pb-4 pt-5 backdrop-blur sm:px-6">
        <SheetTitle className="sr-only">Edit {party.name}</SheetTitle>
        <SheetDescription className="sr-only">Change this party's details and political positions.</SheetDescription>
        <div className="flex items-start gap-3 pr-8">
          <span className="mt-1 h-12 w-2 shrink-0 rounded-full" style={{ background: party.color }} />
          <PartyHeading name={party.name} spectrumLabel={party.spectrumLabel} ideologies={party.ideologies} size="lg" />
        </div>
      </div>

      <Section title="Identity">
        <div className="grid gap-3">
          <div className="grid gap-1.5">
            <Label htmlFor="pname">Party name</Label>
            <Input
              id="pname"
              value={party.name}
              placeholder="e.g. United Socialist Party of Venezuela"
              onChange={(e) => onChange({ name: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-1.5">
              <Label htmlFor="pabbr">Abbreviation</Label>
              <div className="flex gap-1.5">
                <Input id="pabbr" value={party.abbreviation} maxLength={10} onChange={(e) => onChange({ abbreviation: e.target.value })} />
                <Button variant="outline" size="icon" title="Generate from name" onClick={() => onChange({ abbreviation: abbreviate(party.name) })}>
                  <Sparkles />
                </Button>
              </div>
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="pleader">Leader</Label>
              <Input id="pleader" value={party.leader} placeholder="Optional" onChange={(e) => onChange({ leader: e.target.value })} />
            </div>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="pmembers">Party members</Label>
            <Input
              id="pmembers"
              type="number"
              min={0}
              placeholder="Unknown"
              value={party.members || ""}
              onChange={(e) => onChange({ members: Math.max(0, Math.floor(Number(e.target.value) || 0)) })}
              className="font-mono"
            />
          </div>
          <div className="grid gap-1.5">
            <Label>Colour</Label>
            <div className="flex flex-wrap items-center gap-1.5">
              {SWATCHES.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-label={`Colour ${c}`}
                  onClick={() => onChange({ color: c })}
                  className="h-7 w-7 rounded-full border-2 transition-transform hover:scale-110 data-[active=true]:border-foreground data-[active=false]:border-card"
                  data-active={party.color.toLowerCase() === c}
                  style={{ background: c }}
                />
              ))}
              <label className="relative ml-1 flex h-8 items-center gap-2 rounded-md border border-input bg-background px-2 text-xs font-mono">
                <input
                  type="color"
                  value={party.color}
                  onChange={(e) => onChange({ color: e.target.value })}
                  className="h-5 w-5 cursor-pointer rounded border-0 bg-transparent p-0"
                />
                {party.color.toUpperCase()}
              </label>
            </div>
          </div>
        </div>
      </Section>

      <Section title={parl.seatMode === "votes" ? "Election result" : "Seats"}>
        {parl.seatMode === "manual" ? (
          <div className="flex items-center gap-4">
            <Slider
              value={[party.seats]}
              min={0}
              max={Math.max(parl.totalSeats, party.seats)}
              step={1}
              onValueChange={([v = 0]) => onChange({ seats: v })}
            />
            <Input
              type="number"
              min={0}
              className="w-24 font-mono"
              value={party.seats}
              onChange={(e) => onChange({ seats: Math.max(0, Number(e.target.value) || 0) })}
            />
          </div>
        ) : (
          <div className="grid gap-2">
            <div className="flex items-center gap-4">
              <Slider value={[party.votes]} min={0} max={60} step={0.1} onValueChange={([v = 0]) => onChange({ votes: v })} />
              <div className="flex items-center gap-1">
                <Input
                  type="number"
                  min={0}
                  step={0.1}
                  className="w-24 font-mono"
                  value={party.votes}
                  onChange={(e) => onChange({ votes: Math.max(0, Number(e.target.value) || 0) })}
                />
                <span className="text-sm text-muted-foreground">%</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Wins <span className="font-mono font-semibold text-foreground">{party.effectiveSeats}</span> seats under the current
              election rules.
            </p>
          </div>
        )}
      </Section>

      <Section
        title="Spectrum label"
        aside={
          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            Set manually
            <Switch
              checked={party.spectrumMode === "manual"}
              onCheckedChange={(v) => onChange({ spectrumMode: v ? "manual" : "auto", manualSpectrum: range })}
            />
          </label>
        }
      >
        {party.spectrumMode === "manual" ? (
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-1.5">
              <Label>From</Label>
              <Select
                value={String(party.manualSpectrum.from)}
                onValueChange={(v) => {
                  const from = Number(v);
                  let to = party.manualSpectrum.to;
                  if (Math.abs(to - from) > MAX_SPECTRUM_SPAN) to = from;
                  onChange({ manualSpectrum: { from, to } });
                }}
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {SPECTRUM.map((s, i) => <SelectItem key={i} value={String(i)}>{s}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-1.5">
              <Label>To</Label>
              <Select
                value={String(party.manualSpectrum.to)}
                onValueChange={(v) => onChange({ manualSpectrum: clampSpectrumRange({ from: party.manualSpectrum.from, to: Number(v) }) })}
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {SPECTRUM.map((s, i) =>
                    Math.abs(i - party.manualSpectrum.from) <= MAX_SPECTRUM_SPAN ? (
                      <SelectItem key={i} value={String(i)}>{s}</SelectItem>
                    ) : null,
                  )}
                </SelectContent>
              </Select>
            </div>
            <p className="col-span-2 text-xs text-muted-foreground">A label can span at most two steps, e.g. {SPECTRUM[2]} to {SPECTRUM[4]}.</p>
          </div>
        ) : (
          <SpectrumBar range={range} labels={SPECTRUM} />
        )}
      </Section>

      <Section
        title="Political compass"
        aside={
          party.compassMode === "manual" ? (
            <Button variant="ghost" size="sm" onClick={() => onChange({ compassMode: "auto" })}>
              <RotateCcw /> Use positions
            </Button>
          ) : (
            <span className="text-xs text-muted-foreground">Drag to place freely</span>
          )
        }
      >
        <div className="grid grid-cols-[minmax(0,180px)_1fr] items-center gap-4">
          <PoliticalCompass
            compact
            dots={[{ id: party.id, label: party.abbreviation, color: party.color, point: party.point, manual: party.compassMode === "manual" }]}
            onMove={(_, point) => onChange({ compassMode: "manual", manualCompass: point })}
          />
          <dl className="grid gap-2 text-sm">
            <div>
              <dt className="eyebrow">Placement</dt>
              <dd className="font-medium">{quadrantName(party.point, parl.labels)}</dd>
            </div>
            <div className="font-mono text-xs">
              <div>Economic {party.point.x.toFixed(1)}</div>
              <div>Social {party.point.y.toFixed(1)}</div>
            </div>
            <dd className="text-xs text-muted-foreground">
              {party.compassMode === "manual"
                ? `Placed by hand. Positions suggest ${auto.x.toFixed(1)}, ${auto.y.toFixed(1)}.`
                : "Calculated from the positions below."}
            </dd>
          </dl>
        </div>
      </Section>

      <Section title={`Ideologies · ${party.ideologies.length}`}>
        {party.ideologies.length > 0 && (
          <>
            <ol className="mb-1.5 flex flex-wrap gap-1.5">
              {party.ideologies.map((name, idx) => (
                <li
                  key={name}
                  draggable
                  onDragStart={() => setDragIdx(idx)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (dragIdx !== null && dragIdx !== idx) moveIdeology(dragIdx, idx);
                    setDragIdx(null);
                  }}
                  onDragEnd={() => setDragIdx(null)}
                  data-dragging={dragIdx === idx}
                  className="inline-flex cursor-grab items-center rounded-full bg-primary py-0.5 pl-1 pr-0.5 text-xs font-medium text-primary-foreground data-[dragging=true]:opacity-50"
                >
                  <GripVertical className="h-3 w-3 opacity-60" aria-hidden />
                  <button type="button" aria-label={`Move ${name} earlier`} disabled={idx === 0} onClick={() => moveIdeology(idx, idx - 1)} className="rounded-full p-0.5 disabled:opacity-30">
                    <ChevronLeft className="h-3 w-3" />
                  </button>
                  <span className="px-0.5">{name}</span>
                  <button type="button" aria-label={`Move ${name} later`} disabled={idx === party.ideologies.length - 1} onClick={() => moveIdeology(idx, idx + 1)} className="rounded-full p-0.5 disabled:opacity-30">
                    <ChevronRight className="h-3 w-3" />
                  </button>
                  <button type="button" aria-label={`Remove ${name}`} onClick={() => toggleIdeology(name)} className="rounded-full p-0.5 hover:bg-primary-foreground/20">
                    <X className="h-3 w-3" />
                  </button>
                </li>
              ))}
            </ol>
            <p className="mb-3 text-[0.68rem] text-muted-foreground">Drag or use the arrows to change the order. The first ideology is shown first under the party name.</p>
          </>
        )}
        <div className="relative mb-3">
          <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${IDEOLOGIES.length} ideologies…`} className="pl-8" />
        </div>
        <div className="max-h-72 space-y-3 overflow-y-auto rounded-lg border border-border bg-background p-3">
          {filteredGroups.map(({ group, items }) => (
            <div key={group}>
              <div className="mb-1.5 text-[0.68rem] font-semibold uppercase tracking-wider text-muted-foreground">{group}</div>
              <div className="flex flex-wrap gap-1.5">
                {items.map((i) => {
                  const active = party.ideologies.includes(i.name);
                  return (
                    <button
                      key={i.name}
                      type="button"
                      onClick={() => toggleIdeology(i.name)}
                      data-active={active}
                      className="rounded-full border border-border px-2.5 py-1 text-xs transition-colors hover:border-primary data-[active=true]:border-primary data-[active=true]:bg-primary data-[active=true]:text-primary-foreground"
                    >
                      {i.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
          {query && !filteredGroups.length && (
            <button
              type="button"
              className="text-sm text-primary underline-offset-2 hover:underline"
              onClick={() => {
                toggleIdeology(query.trim());
                setQuery("");
              }}
            >
              Add custom ideology "{query.trim()}"
            </button>
          )}
        </div>
        <Button variant="outline" size="sm" className="mt-3" disabled={!party.ideologies.some((n) => IDEOLOGY_BY_NAME[n])} onClick={suggestFromIdeologies}>
          <Sparkles /> Set positions from ideologies
        </Button>
      </Section>

      <Section
        title="Positions on the issues"
        aside={
          <div className="flex gap-1">
            <Button variant="ghost" size="sm" onClick={randomise}><Dices /> Random</Button>
            <Button variant="ghost" size="sm" onClick={() => onChange({ positions: profile(0, 0), compassMode: "auto" })}><RotateCcw /> Centre</Button>
          </div>
        }
      >
        {(["economic", "social"] as const).map((axis) => (
          <div key={axis} className="mb-5 last:mb-0">
            <div className="mb-3 font-display text-lg font-semibold">{axis === "economic" ? "Economy" : "Society & state"}</div>
            <div className="grid gap-5">
              {ISSUES.filter((i) => i.axis === axis).map((issue) => {
                const v = party.positions[issue.id] ?? 0;
                return (
                  <div key={issue.id}>
                    <div className="mb-1 flex items-baseline justify-between gap-2">
                      <div className="text-sm font-medium">{issue.question}</div>
                      <div className="font-mono text-xs text-muted-foreground">{v > 0 ? `+${v}` : v}</div>
                    </div>
                    <Slider
                      value={[v]}
                      min={-100}
                      max={100}
                      step={5}
                      onValueChange={([nv = 0]) => onChange({ positions: { ...party.positions, [issue.id]: nv } })}
                    />
                    <div className="mt-1 flex justify-between text-[0.7rem] text-muted-foreground">
                      <span>{issue.min}</span>
                      <span>{issue.max}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </Section>

      <div className="flex gap-2 border-t border-border px-5 pt-5 sm:px-6">
        <Button variant="outline" onClick={onDuplicate}><Copy /> Duplicate</Button>
        <Button variant="destructive" className="ml-auto" onClick={onDelete}><Trash2 /> Delete party</Button>
      </div>
    </div>
  );
}

function SpectrumBar({ range, labels }: { range: { from: number; to: number }; labels: string[] }) {
  return (
    <div>
      <div className="grid grid-cols-7 gap-1">
        {labels.map((s, i) => (
          <div
            key={i}
            data-active={i >= range.from && i <= range.to}
            className="h-2.5 rounded-sm bg-muted data-[active=true]:bg-primary"
          />
        ))}
      </div>
      <div className="mt-1.5 grid grid-cols-7 gap-1 text-center text-[0.6rem] leading-tight text-muted-foreground">
        {labels.map((s, i) => <span key={i} className="break-words">{s}</span>)}
      </div>
    </div>
  );
}
