import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useRef, useState } from "react";
import { BookOpen, FolderOpen, Landmark, LayoutList, RotateCcw, Table2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChamberChart } from "@/components/parliament/ChamberChart";
import { CoalitionPanel, SeatBar } from "@/components/parliament/CoalitionPanel";
import { PartyEditor } from "@/components/parliament/PartyEditor";
import { PartyList } from "@/components/parliament/PartyList";
import { PoliticalCompass } from "@/components/parliament/PoliticalCompass";
import { PartyHeading } from "@/components/parliament/PartyHeading";
import { SettingsPanel } from "@/components/parliament/SettingsPanel";
import { VotePanel } from "@/components/parliament/VotePanel";
import { BlocsPanel } from "@/components/parliament/BlocsPanel";
import { GovernmentPanel } from "@/components/parliament/GovernmentPanel";
import { LabelsEditor } from "@/components/parliament/LabelsEditor";
import { PartyTable } from "@/components/parliament/PartyTable";
import { SavesDialog } from "@/components/parliament/SavesDialog";
import { TemplatesDialog } from "@/components/parliament/TemplatesDialog";
import { useSaves } from "@/hooks/use-saves";
import { toast } from "sonner";
import { randomParty, useParliament } from "@/hooks/use-parliament";
import { deriveParliament } from "@/lib/parliament/derive";
import { makeParty } from "@/lib/parliament/presets";
import { randomColor } from "@/lib/parliament/names";
import { effectiveParties, gallagherIndex } from "@/lib/parliament/seats";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Parliament Simulator — build your own chamber" },
      {
        name: "description",
        content:
          "Choose your parliament's size and shape, create parties with colours, ideologies and positions, and see them on a political compass.",
      },
      { property: "og:title", content: "Parliament Simulator — build your own chamber" },
      {
        property: "og:description",
        content: "Design a parliament, found parties, form coalitions and put bills to a vote.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const store = useParliament();
  const { parl, update, updateParty } = store;
  const derived = useMemo(() => deriveParliament(parl), [parl]);
  const [highlight, setHighlight] = useState<string | null>(null);
  const [focus, setFocus] = useState<string | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [tab, setTab] = useState("parties");
  const chartRef = useRef<SVGSVGElement>(null);
  const saves = useSaves();
  const [savesOpen, setSavesOpen] = useState(false);
  const [templatesOpen, setTemplatesOpen] = useState(false);
  const [partyView, setPartyView] = useState<"cards" | "table">("cards");
  const loadParl = (p: typeof parl) => {
    store.setParl(p);
    setFocus(null);
    setHighlight(null);
  };

  const editingParty = derived.parties.find((p) => p.id === editing) ?? null;
  const largest = [...derived.parties].sort((a, b) => b.effectiveSeats - a.effectiveSeats)[0];
  const enp = effectiveParties(derived.parties.map((p) => p.effectiveSeats));
  const totalVotes = parl.parties.reduce((s, p) => s + p.votes, 0);
  const gallagher =
    parl.seatMode === "votes" && totalVotes > 0 && derived.allocated > 0
      ? gallagherIndex(
          derived.parties.map((p) => ({
            votePct: (p.votes / totalVotes) * 100,
            seatPct: (p.effectiveSeats / derived.allocated) * 100,
          })),
        )
      : null;

  const addParty = () => {
    const free = Math.max(0, parl.totalSeats - derived.allocated);
    const party = makeParty({
      name: "New Party",
      color: randomColor(),
      seats: Math.min(free, Math.max(1, Math.round(parl.totalSeats * 0.05))),
      votes: 5,
    });
    store.addParty(party);
    setEditing(party.id);
  };

  const addRandom = () => {
    const party = randomParty(parl.country);
    const free = Math.max(0, parl.totalSeats - derived.allocated);
    store.addParty({ ...party, seats: Math.min(free, party.seats) });
  };

  const downloadImage = () => exportChartImage(chartRef.current, parl.name, parl.country, derived);

  return (
    <div className="min-h-screen">
      <header className="border-b border-border bg-card/70 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Landmark className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <div className="eyebrow">Parliament Simulator</div>
            <div className="truncate font-display text-lg font-semibold leading-tight">{parl.country}</div>
          </div>
          <div className="ml-auto flex shrink-0 gap-2">
            <Button variant="outline" size="sm" onClick={() => setTemplatesOpen(true)}><BookOpen /> <span className="hidden sm:inline">Templates</span></Button>
            <Button size="sm" onClick={() => setSavesOpen(true)}><FolderOpen /> <span className="hidden sm:inline">My parliaments</span></Button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:py-8">
        <section className="space-y-4 lg:sticky lg:top-6 lg:self-start">
          <div className="panel p-4 sm:p-6">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <h1 className="text-3xl font-semibold sm:text-4xl">{parl.name}</h1>
              <div className="font-mono text-xs text-muted-foreground">
                {parl.totalSeats} seats · {derived.majority} for majority
              </div>
            </div>
            <div className="rule-double mt-3 pt-4">
              <ChamberChart
                ref={chartRef}
                derived={derived}
                blocs={parl.blocs}
                coalition={tab === "coalition" ? parl.coalition : []}
                shape={parl.shape}
                rows={parl.rows}
                active={highlight ?? focus}
                onHover={setHighlight}
                onSeatClick={(id) => setFocus((f) => (id && f !== id ? id : null))}
              />
            </div>

            <div className="mt-4 min-h-12">
              {highlight && derived.parties.find((p) => p.id === highlight) ? (
                <HoverCard party={derived.parties.find((p) => p.id === highlight)!} total={parl.totalSeats} />
              ) : (
                <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
                  {derived.seating.map((p) => (
                    <li
                      key={p.id}
                      className="flex cursor-pointer items-center gap-1.5 text-sm transition-opacity"
                      style={{ opacity: focus && focus !== p.id ? 0.3 : 1 }}
                      onMouseEnter={() => setHighlight(p.id)}
                      onMouseLeave={() => setHighlight(null)}
                      onClick={() => setFocus((f) => (f === p.id ? null : p.id))}
                    >
                      <span className="h-3 w-3 rounded-full" style={{ background: p.color }} />
                      <span className="font-medium">{p.abbreviation}</span>
                      <span className="font-mono text-xs text-muted-foreground">{p.effectiveSeats}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <SeatBar derived={derived} />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label="Largest party" value={largest?.effectiveSeats ? largest.abbreviation : "—"} sub={largest?.effectiveSeats ? `${largest.effectiveSeats} seats` : ""} />
            <Stat label="Government" value={derived.coalitionSeats ? String(derived.coalitionSeats) : "—"} sub={derived.coalitionSeats ? (derived.coalitionSeats >= derived.majority ? "majority" : "minority") : "none formed"} />
            <Stat label="Effective parties" value={enp ? enp.toFixed(2) : "—"} sub="fragmentation" />
            {gallagher !== null ? (
              <Stat label="Disproportionality" value={gallagher.toFixed(2)} sub="Gallagher index" />
            ) : (
              <Stat label="Seats filled" value={`${derived.allocated}`} sub={`of ${parl.totalSeats}`} />
            )}
          </div>
        </section>

        <section className="lg:sticky lg:top-6 lg:h-[calc(100dvh-3rem)] lg:overflow-y-auto lg:overscroll-contain lg:pr-1">
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="mb-4 grid h-auto w-full grid-cols-3 bg-secondary sm:grid-cols-6 p-1">
              <TabsTrigger value="parties" className="px-1 text-xs sm:text-sm">Parties</TabsTrigger>
              <TabsTrigger value="compass" className="px-1 text-xs sm:text-sm">Compass</TabsTrigger>
              <TabsTrigger value="coalition" className="px-1 text-xs sm:text-sm">Coalition</TabsTrigger>
              <TabsTrigger value="government" className="px-1 text-xs sm:text-sm">Government</TabsTrigger>
              <TabsTrigger value="vote" className="px-1 text-xs sm:text-sm">Vote</TabsTrigger>
              <TabsTrigger value="chamber" className="px-1 text-xs sm:text-sm">Chamber</TabsTrigger>
            </TabsList>

            <TabsContent value="parties">
              <div className="mb-3 flex justify-end gap-1">
                <Button size="sm" variant={partyView === "cards" ? "secondary" : "ghost"} onClick={() => setPartyView("cards")}><LayoutList /> Cards</Button>
                <Button size="sm" variant={partyView === "table" ? "secondary" : "ghost"} onClick={() => setPartyView("table")}><Table2 /> Quick list</Button>
              </div>
              {partyView === "table" ? (
                <PartyTable parl={parl} derived={derived} onChange={updateParty} onRemove={store.removeParty} onMove={store.moveParty} setParl={store.setParl} />
              ) : (
              <PartyList
                parl={parl}
                derived={derived}
                highlight={highlight}
                onHover={setHighlight}
                onEdit={setEditing}
                onAdd={addParty}
                onAddRandom={addRandom}
                onMove={store.moveParty}
              />
              )}
            </TabsContent>

            <TabsContent value="compass">
              <div className="panel p-3 sm:p-5">
                <PoliticalCompass
                  dots={derived.parties.map((p) => ({
                    id: p.id,
                    label: p.abbreviation,
                    color: p.color,
                    point: p.point,
                    size: derived.chamberSize ? Math.sqrt(p.effectiveSeats / derived.chamberSize) : 0.2,
                    manual: p.compassMode === "manual",
                  }))}
                  highlight={highlight}
                  labels={derived.labels}
                  onMove={(id, point) => updateParty(id, { compassMode: "manual", manualCompass: point })}
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-2">
                <p className="text-xs text-muted-foreground">Drag parties to place them anywhere. Dashed outline = placed by hand.</p>
                {derived.parties.some((p) => p.compassMode === "manual") && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => parl.parties.forEach((p) => updateParty(p.id, { compassMode: "auto" }))}
                  >
                    <RotateCcw /> Reset all
                  </Button>
                )}
              </div>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {[...derived.parties].sort((a, b) => a.score - b.score).map((p) => (
                  <li
                    key={p.id}
                    className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-border bg-card p-3"
                    onMouseEnter={() => setHighlight(p.id)}
                    onMouseLeave={() => setHighlight(null)}
                    onClick={() => setEditing(p.id)}
                  >
                    <span className="mt-1 h-3 w-3 shrink-0 rounded-full" style={{ background: p.color }} />
                    <div className="min-w-0 flex-1">
                      <PartyHeading name={p.name} spectrumLabel={p.spectrumLabel} ideologies={p.ideologies} />
                    </div>
                    <span className="font-mono text-[0.65rem] text-muted-foreground">
                      {p.point.x.toFixed(1)}, {p.point.y.toFixed(1)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="rule-double mt-5 pt-5">
                <h3 className="mb-3 font-display text-lg font-semibold">Compass wording</h3>
                <LabelsEditor labels={parl.labels} onChange={(labels) => update({ labels })} />
              </div>
            </TabsContent>

            <TabsContent value="coalition">
              <CoalitionPanel parl={parl} derived={derived} onToggle={store.toggleCoalition} onSet={(ids) => update({ coalition: ids })} />
              <div className="rule-double mt-6 pt-5">
                <BlocsPanel parl={parl} derived={derived} onSave={store.upsertBloc} onRemove={store.removeBloc} onViewMode={(viewMode) => update({ viewMode })} />
              </div>
            </TabsContent>

            <TabsContent value="government">
              <GovernmentPanel parl={parl} derived={derived} onChange={(government) => update({ government })} />
            </TabsContent>

            <TabsContent value="vote">
              <VotePanel parl={parl} derived={derived} />
            </TabsContent>

            <TabsContent value="chamber">
              <SettingsPanel parl={parl} derived={derived} update={update} setParl={store.setParl} onDownloadImage={downloadImage} onOpenTemplates={() => setTemplatesOpen(true)} />
            </TabsContent>
          </Tabs>
        </section>
      </main>

      <PartyEditor
        party={editingParty}
        parl={parl}
        open={!!editingParty}
        onOpenChange={(o) => !o && setEditing(null)}
        onChange={updateParty}
        onDelete={store.removeParty}
        onDuplicate={store.duplicateParty}
      />
      <SavesDialog open={savesOpen} onOpenChange={setSavesOpen} saves={saves} parl={parl} onLoad={loadParl} />
      <TemplatesDialog
        open={templatesOpen}
        onOpenChange={setTemplatesOpen}
        onPick={(p) => {
          loadParl(p);
          saves.select(null);
          setTemplatesOpen(false);
          toast.success(`Loaded ${p.name}`);
        }}
      />
    </div>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="panel px-3 py-2.5">
      <div className="eyebrow truncate">{label}</div>
      <div className="mt-0.5 truncate font-display text-xl font-semibold">{value}</div>
      <div className="truncate text-[0.68rem] text-muted-foreground">{sub}</div>
    </div>
  );
}

function HoverCard({ party, total }: { party: ReturnType<typeof deriveParliament>["parties"][number]; total: number }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-1 h-10 w-1.5 shrink-0 rounded-full" style={{ background: party.color }} />
      <PartyHeading name={party.name} spectrumLabel={party.spectrumLabel} ideologies={party.ideologies} className="flex-1" />
      <div className="text-right">
        <div className="font-mono text-xl font-semibold leading-none">{party.effectiveSeats}</div>
        <div className="font-mono text-[0.68rem] text-muted-foreground">{((party.effectiveSeats / Math.max(1, total)) * 100).toFixed(1)}%</div>
      </div>
    </div>
  );
}

async function exportChartImage(
  svg: SVGSVGElement | null,
  name: string,
  country: string,
  derived: ReturnType<typeof deriveParliament>,
) {
  if (!svg) return;
  const css = getComputedStyle(document.documentElement);
  const token = (n: string) => css.getPropertyValue(`--${n}`).trim();
  const vb = svg.viewBox.baseVal;
  const W = 1600;
  const chartH = Math.round((W - 160) * (vb.height / vb.width));
  const legendRows = Math.ceil(derived.seating.length / 3);
  const H = 200 + chartH + 60 + legendRows * 56 + 60;

  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("width", String(W - 160));
  clone.setAttribute("height", String(chartH));
  clone.querySelectorAll("circle").forEach((c) => c.removeAttribute("style"));
  const str = new XMLSerializer()
    .serializeToString(clone)
    .replace(/var\(--([\w-]+)\)/g, (_, n: string) => token(n) || "#ccc");

  const img = new Image();
  const url = URL.createObjectURL(new Blob([str], { type: "image/svg+xml" }));
  await new Promise<void>((res, rej) => {
    img.onload = () => res();
    img.onerror = () => rej();
    img.src = url;
  });

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = token("paper");
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = token("ink");
  ctx.font = "600 64px Fraunces, Georgia, serif";
  ctx.fillText(name, 80, 120);
  ctx.font = "400 26px 'IBM Plex Mono', monospace";
  ctx.fillStyle = token("muted-foreground");
  ctx.fillText(`${country.toUpperCase()} · ${derived.chamberSize} SEATS · MAJORITY ${derived.majority}`, 80, 166);
  ctx.drawImage(img, 80, 200, W - 160, chartH);
  URL.revokeObjectURL(url);

  derived.seating.forEach((p, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 80 + col * ((W - 160) / 3);
    const y = 200 + chartH + 80 + row * 56;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(x + 12, y - 9, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = token("ink");
    ctx.font = "600 26px 'IBM Plex Sans', sans-serif";
    const label = p.name.length > 26 ? `${p.abbreviation}` : p.name;
    ctx.fillText(`${label}  ${p.effectiveSeats}`, x + 36, y);
  });

  const a = document.createElement("a");
  a.href = canvas.toDataURL("image/png");
  a.download = `${name.replace(/\W+/g, "-").toLowerCase() || "parliament"}.png`;
  a.click();
}
