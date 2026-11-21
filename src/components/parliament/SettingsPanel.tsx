import { useRef } from "react";
import { BookOpen, Download, FileJson, Link2, Scale, Shuffle, Upload } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { encodeShare, isParliament } from "@/hooks/use-parliament";
import { SHAPE_LABELS, chamberLayout } from "@/lib/parliament/layout";
import { CorporateEditor } from "@/components/parliament/CorporateEditor";
import { formatCount } from "@/components/parliament/PartyList";
import { METHOD_LABELS, scaleSeats } from "@/lib/parliament/seats";
import type { DerivedParliament } from "@/lib/parliament/derive";
import type { AllocationMethod, ChamberShape, Parliament, SortMode } from "@/lib/parliament/types";

interface Props {
  parl: Parliament;
  derived: DerivedParliament;
  update: (patch: Partial<Parliament>) => void;
  setParl: (p: Parliament) => void;
  onDownloadImage: () => void;
  onOpenTemplates?: () => void;
}

const MINI_COLORS = ["#c1121f", "#e5383b", "#f4a261", "#1d3557", "#023e8a"];

function ShapeIcon({ shape }: { shape: ChamberShape }) {
  const l = chamberLayout(30, shape, 0, 16, { unions: 9, employers: 9 });
  const { x, y, w, h } = l.viewBox;
  return (
    <svg viewBox={`${x} ${y} ${w} ${h}`} className="h-10 w-full">
      {l.seats.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={l.seatRadius} fill={MINI_COLORS[Math.floor(((i % 30) / 30) * MINI_COLORS.length)]} />
      ))}
    </svg>
  );
}

export function SettingsPanel({ parl, derived, update, setParl, onDownloadImage, onOpenTemplates }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);

  const fitSeats = () => {
    const scaled = scaleSeats(parl.parties.map((p) => ({ id: p.id, votes: p.seats })), parl.totalSeats);
    setParl({ ...parl, parties: parl.parties.map((p) => ({ ...p, seats: scaled[p.id] ?? 0 })) });
    toast.success("Seats scaled to fit the chamber");
  };

  const snapElection = () => {
    const parties = parl.parties.map((p) => {
      const swing = (Math.random() - 0.5) * Math.max(3, p.votes * 0.5);
      return { ...p, votes: Math.max(0.1, Math.round((p.votes + swing) * 10) / 10) };
    });
    setParl({ ...parl, seatMode: "votes", parties });
    toast("Snap election held", { description: "Vote shares swung — seats reallocated." });
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(parl, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${parl.name.replace(/\W+/g, "-").toLowerCase() || "parliament"}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const importJson = async (file: File) => {
    try {
      const data = JSON.parse(await file.text());
      if (!isParliament(data)) throw new Error("bad");
      setParl(data);
      toast.success(`Loaded ${data.name}`);
    } catch {
      toast.error("That file isn't a saved parliament.");
    }
  };

  const share = async () => {
    const url = `${window.location.origin}${window.location.pathname}#p=${encodeShare(parl)}`;
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Share link copied");
    } catch {
      toast.error("Couldn't copy the link");
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <Label htmlFor="cname">Chamber name</Label>
          <Input id="cname" value={parl.name} onChange={(e) => update({ name: e.target.value })} />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="country">Country</Label>
          <Input id="country" value={parl.country} onChange={(e) => update({ country: e.target.value })} />
        </div>
      </div>

      <div className="grid gap-2">
        <div className="flex items-baseline justify-between">
          <Label>Number of seats</Label>
          <span className="font-mono text-xs text-muted-foreground">majority {derived.majority}</span>
        </div>
        <div className="flex items-center gap-4">
          <Slider value={[parl.totalSeats]} min={1} max={1000} step={1} onValueChange={([v = 0]) => update({ totalSeats: v })} />
          <Input
            type="number"
            min={1}
            max={3000}
            className="w-24 font-mono"
            value={parl.totalSeats}
            onChange={(e) => update({ totalSeats: Math.min(3000, Math.max(1, Number(e.target.value) || 1)) })}
          />
        </div>
        {parl.seatMode === "manual" && derived.allocated !== parl.totalSeats && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-accent px-3 py-2 text-sm">
            <span>
              {derived.allocated > parl.totalSeats
                ? `${derived.allocated - parl.totalSeats} seats over capacity`
                : `${parl.totalSeats - derived.allocated} seats unallocated`}
            </span>
            {derived.allocated > 0 && (
              <Button size="sm" variant="outline" onClick={fitSeats}><Scale /> Scale parties to fit</Button>
            )}
          </div>
        )}
      </div>

      <div className="grid gap-2">
        <Label>Chamber shape</Label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {(Object.keys(SHAPE_LABELS) as ChamberShape[]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => update({ shape: s })}
              data-active={parl.shape === s}
              className="rounded-xl border border-border bg-card p-3 text-left transition-all hover:border-primary data-[active=true]:border-primary data-[active=true]:ring-2 data-[active=true]:ring-primary/25"
            >
              <ShapeIcon shape={s} />
              <div className="mt-2 text-sm font-semibold">{SHAPE_LABELS[s].label}</div>
              <div className="text-[0.68rem] leading-snug text-muted-foreground">{SHAPE_LABELS[s].hint}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-2">
        <div className="flex items-center justify-between">
          <Label>{parl.shape === "westminster" ? "Bench depth" : "Rows"}</Label>
          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            Automatic
            <Switch checked={parl.rows === 0} onCheckedChange={(v) => update({ rows: v ? 0 : 6 })} />
          </label>
        </div>
        {parl.rows > 0 && (
          <div className="flex items-center gap-4">
            <Slider value={[parl.rows]} min={1} max={30} step={1} onValueChange={([v = 0]) => update({ rows: v })} />
            <span className="w-8 text-right font-mono text-sm">{parl.rows}</span>
          </div>
        )}
      </div>

      {parl.shape === "corporatist" && (
        <div className="grid gap-2">
          <Label>Union & employer blocks</Label>
          <p className="text-xs text-muted-foreground">
            These seats sit under the hemicycle and count towards the majority. Seats affiliated with a party add to that party's strength.
          </p>
          <CorporateEditor parl={parl} derived={derived} update={update} />
        </div>
      )}

      <div className="grid gap-1.5">
        <Label>Seat order</Label>
        <Select value={parl.sortMode} onValueChange={(v) => update({ sortMode: v as SortMode })}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="spectrum">Left to right (by compass)</SelectItem>
            <SelectItem value="seats">Largest party first</SelectItem>
            <SelectItem value="custom">Custom (party list order)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="rule-double pt-5">
        <h3 className="mb-3 font-display text-lg font-semibold">How seats are decided</h3>
        <div className="grid gap-4">
          <div className="grid grid-cols-2 gap-2">
            {(["manual", "votes"] as const).map((m) => (
              <button
                key={m}
                type="button"
                data-active={parl.seatMode === m}
                onClick={() => update({ seatMode: m })}
                className="rounded-xl border border-border bg-card p-3 text-left transition-all data-[active=true]:border-primary data-[active=true]:ring-2 data-[active=true]:ring-primary/25"
              >
                <div className="text-sm font-semibold">{m === "manual" ? "Set seats myself" : "Hold an election"}</div>
                <div className="text-[0.68rem] text-muted-foreground">
                  {m === "manual" ? "Type each party's seats" : "Enter vote shares, seats are calculated"}
                </div>
              </button>
            ))}
          </div>
          {parl.seatMode === "votes" && (
            <>
              <div className="grid gap-1.5">
                <Label>Counting method</Label>
                <Select value={parl.method} onValueChange={(v) => update({ method: v as AllocationMethod })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {(Object.keys(METHOD_LABELS) as AllocationMethod[]).map((m) => (
                      <SelectItem key={m} value={m}>{METHOD_LABELS[m]}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-1.5">
                <div className="flex items-baseline justify-between">
                  <Label>Electoral threshold</Label>
                  <span className="font-mono text-xs">{parl.threshold}%</span>
                </div>
                <Slider value={[parl.threshold]} min={0} max={15} step={0.5} onValueChange={([v = 0]) => update({ threshold: v })} />
              </div>
            </>
          )}
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-1.5">
              <Label htmlFor="voters">People who voted</Label>
              <Input
                id="voters"
                type="number"
                min={0}
                placeholder="Not set"
                className="font-mono"
                value={parl.voters || ""}
                onChange={(e) => update({ voters: Math.max(0, Math.floor(Number(e.target.value) || 0)) })}
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="electorate">Eligible voters</Label>
              <Input
                id="electorate"
                type="number"
                min={0}
                placeholder="Not set"
                className="font-mono"
                value={parl.electorate || ""}
                onChange={(e) => update({ electorate: Math.max(0, Math.floor(Number(e.target.value) || 0)) })}
              />
            </div>
            {parl.voters > 0 && (
              <p className="col-span-2 text-sm text-muted-foreground">
                {formatCount(parl.voters)} votes cast
                {parl.electorate > 0 && (
                  <>
                    {" "}· turnout <span className="font-mono font-semibold text-foreground">{Math.min(100, (parl.voters / parl.electorate) * 100).toFixed(1)}%</span>
                  </>
                )}
                {" "}· about {formatCount(Math.round(parl.voters / Math.max(1, parl.totalSeats)))} votes per seat
              </p>
            )}
          </div>
          <Button variant="outline" onClick={snapElection}><Shuffle /> Call a snap election</Button>
        </div>
      </div>

      <div className="rule-double pt-5">
        <h3 className="mb-3 font-display text-lg font-semibold">Save & share</h3>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" onClick={onDownloadImage}><Download /> Diagram image</Button>
          <Button variant="outline" onClick={share}><Link2 /> Copy link</Button>
          <Button variant="outline" onClick={exportJson}><FileJson /> Export file</Button>
          <Button variant="outline" onClick={() => fileRef.current?.click()}><Upload /> Import file</Button>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) importJson(f);
            e.target.value = "";
          }}
        />
      </div>

      {onOpenTemplates && (
        <div className="rule-double pt-5">
          <h3 className="mb-3 font-display text-lg font-semibold">Start from a template</h3>
          <Button variant="outline" className="w-full" onClick={onOpenTemplates}><BookOpen /> Browse modern, historical & fictional parliaments</Button>
        </div>
      )}
    </div>
  );
}
