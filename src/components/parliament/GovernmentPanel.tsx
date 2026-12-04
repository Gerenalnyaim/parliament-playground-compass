import { useRef } from "react";
import { Camera, Crown, Landmark, Plus, RotateCcw, Shuffle, Trash2, Users, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { DerivedParliament } from "@/lib/parliament/derive";
import { GOVERNMENT_SYSTEMS, GOV_KINDS, POST_GROUPS, autoKind, defaultPosts, distributePosts, kindLabel, postsByParty, systemLabel } from "@/lib/parliament/government";
import { uid } from "@/lib/parliament/names";
import type { GovPost, Government, Parliament, PostGroup } from "@/lib/parliament/types";

interface Props {
  parl: Parliament;
  derived: DerivedParliament;
  onChange: (gov: Government) => void;
}

const NONE = "__none";
const AUTO = "__auto";

/** Shrink an uploaded picture to a small square so it fits in browser storage. */
async function toPortrait(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  const img = new Image();
  await new Promise<void>((res, rej) => {
    img.onload = () => res();
    img.onerror = () => rej();
    img.src = url;
  });
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const s = Math.min(img.width, img.height);
  ctx.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
  URL.revokeObjectURL(url);
  return canvas.toDataURL("image/jpeg", 0.8);
}

export function GovernmentPanel({ parl, derived, onChange }: Props) {
  const gov = parl.government;
  const byId = new Map(derived.parties.map((p) => [p.id, p]));
  const counts = postsByParty(gov);
  const members = derived.parties.filter((p) => p.inCoalition);
  const supporters = derived.parties.filter((p) => gov.supportIds.includes(p.id) && !p.inCoalition);
  const sorted = [...derived.parties].sort((a, b) => Number(b.inCoalition) - Number(a.inCoalition) || a.score - b.score);
  const supportSeats = supporters.reduce((sum, p) => sum + p.effectiveSeats, 0);
  const totalSupport = derived.coalitionSeats + supportSeats;
  const effectiveKind = gov.kind || autoKind(gov.system, derived.coalitionSeats, members.length, derived.majority);
  const headOfState = gov.posts.find((p) => p.group === "head");
  const headOfGovernment = gov.posts.filter((p) => p.group === "head")[1] ?? headOfState;

  const setPost = (id: string, patch: Partial<GovPost>) =>
    onChange({ ...gov, posts: gov.posts.map((p) => (p.id === id ? { ...p, ...patch } : p)) });
  const addPost = (group: PostGroup) =>
    onChange({ ...gov, posts: [...gov.posts, { id: uid(), title: group === "head" ? "Vice-President" : group === "junior" ? "Junior Minister of " : "Minister of ", partyId: null, holder: "", portrait: "", group }] });
  const shareOut = () => {
    const pool = members.length ? members : derived.parties;
    onChange(distributePosts(gov, pool.map((p) => ({ id: p.id, seats: p.effectiveSeats }))));
  };
  const toggleSupport = (id: string) =>
    onChange({ ...gov, supportIds: gov.supportIds.includes(id) ? gov.supportIds.filter((x) => x !== id) : [...gov.supportIds, id] });

  return (
    <div className="space-y-5">
      <div className="panel overflow-hidden">
        <div className="border-b border-border bg-accent/50 p-4">
          <div className="eyebrow">Government of {parl.country}</div>
          <Input
            value={gov.name}
            onChange={(e) => onChange({ ...gov, name: e.target.value })}
            placeholder={members.length ? `${members[0]?.leader || "New"} government` : "Name this government"}
            className="mt-1 h-auto border-0 bg-transparent px-0 font-display text-2xl font-semibold shadow-none focus-visible:ring-0"
            aria-label="Government name"
          />
          <p className="mt-1 text-sm text-muted-foreground">{systemLabel(gov.system)} · {kindLabel(effectiveKind) || "No government formed"}</p>
        </div>
        <div className="grid grid-cols-2 divide-x divide-border sm:grid-cols-4">
          <Summary label="Head of state" value={headOfState?.holder || headOfState?.title || "—"} />
          <Summary label="Head of government" value={headOfGovernment?.holder || headOfGovernment?.title || "—"} />
          <Summary label="Cabinet parties" value={String(members.length)} />
          <Summary label="Confidence" value={`${totalSupport} / ${derived.votingSeats}`} />
        </div>
      </div>

      <div className="panel space-y-4 p-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <Label>Government structure</Label>
            <Select value={gov.system} onValueChange={(system) => onChange({ ...gov, system })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {GOVERNMENT_SYSTEMS.map((s) => <SelectItem key={s.id} value={s.id}>{s.label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-1.5">
            <Label>Government type</Label>
            <Select value={gov.kind || AUTO} onValueChange={(kind) => onChange({ ...gov, kind: kind === AUTO ? "" : kind })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value={AUTO}>Automatic{effectiveKind ? ` (${kindLabel(effectiveKind)})` : ""}</SelectItem>
                {GOV_KINDS.map((k) => <SelectItem key={k.id} value={k.id}>{k.label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="outline" onClick={() => onChange({ ...gov, posts: defaultPosts(gov.system) })}>
            <RotateCcw /> Typical posts for this structure
          </Button>
          <Button size="sm" variant="outline" onClick={shareOut} disabled={!derived.parties.length}>
            <Shuffle /> Share posts by seats
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-secondary p-3">
            <div className="eyebrow">Cabinet strength</div>
            <div className="mt-1 font-mono text-lg font-semibold">{derived.coalitionSeats} seats</div>
            <div className="text-xs text-muted-foreground">{derived.coalitionSeats >= derived.majority ? "Majority in the chamber" : `${Math.max(0, derived.majority - derived.coalitionSeats)} short of a majority`}</div>
          </div>
          <div className="rounded-lg bg-secondary p-3">
            <div className="eyebrow">With external support</div>
            <div className="mt-1 font-mono text-lg font-semibold">{totalSupport} seats</div>
            <div className="text-xs text-muted-foreground">{supportSeats} confidence-and-supply seats</div>
          </div>
        </div>
      </div>

      <section className="panel p-4">
        <div className="mb-2 flex items-center gap-2">
          <Users className="h-4 w-4 text-primary" />
          <h3 className="font-display text-lg font-semibold">Confidence & supply</h3>
        </div>
        <p className="mb-3 text-xs text-muted-foreground">These parties support the government in confidence votes without holding cabinet posts.</p>
        <div className="flex flex-wrap gap-2">
          {derived.parties.filter((p) => !p.inCoalition).map((p) => {
            const active = gov.supportIds.includes(p.id);
            return (
              <button key={p.id} type="button" onClick={() => toggleSupport(p.id)} data-active={active} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-sm data-[active=true]:border-primary data-[active=true]:bg-accent">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} />
                {p.abbreviation}<span className="font-mono text-xs text-muted-foreground">{p.effectiveSeats}</span>
              </button>
            );
          })}
          {!derived.parties.some((p) => !p.inCoalition) && <p className="text-sm text-muted-foreground">Every party is in the governing coalition.</p>}
        </div>
      </section>

      {Object.keys(counts).length > 0 && (
        <section className="panel p-4">
          <div className="mb-3 flex items-center gap-2"><Crown className="h-4 w-4 text-brass" /><h3 className="font-display text-lg font-semibold">Posts by party</h3></div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {Object.entries(counts).map(([id, n]) => {
              const p = byId.get(id);
              if (!p) return null;
              return <div key={id} className="flex items-center gap-2 rounded-lg bg-secondary px-3 py-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} /><span className="min-w-0 flex-1 truncate text-sm font-medium">{p.abbreviation}</span><span className="font-mono text-sm">{n}</span></div>;
            })}
          </div>
        </section>
      )}

      {POST_GROUPS.map((group) => {
        const posts = gov.posts.map((post, index) => ({ post, index })).filter(({ post }) => post.group === group.id);
        return (
          <section key={group.id}>
            <div className="mb-2 flex items-end justify-between gap-3">
              <div><h3 className="font-display text-lg font-semibold">{group.label}</h3><p className="text-xs text-muted-foreground">{group.hint}</p></div>
              <span className="font-mono text-xs text-muted-foreground">{posts.length}</span>
            </div>
            <ul className="space-y-2">
              {posts.map(({ post, index }) => (
                <PostRow
                  key={post.id}
                  post={post}
                  prominent={group.id === "head" && index === 0}
                  parties={sorted}
                  color={post.partyId ? byId.get(post.partyId)?.color : undefined}
                  onChange={(patch) => setPost(post.id, patch)}
                  onRemove={() => onChange({ ...gov, posts: gov.posts.filter((p) => p.id !== post.id) })}
                />
              ))}
            </ul>
            <Button variant="outline" size="sm" className="mt-2 w-full" onClick={() => addPost(group.id)}><Plus /> Add to {group.label.toLowerCase()}</Button>
          </section>
        );
      })}
      <p className="flex items-center gap-2 text-xs text-muted-foreground"><Landmark className="h-4 w-4" /> Coalition membership is chosen in the Coalition tab; portraits and holder names are optional.</p>
    </div>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return <div className="min-w-0 p-3"><div className="eyebrow truncate">{label}</div><div className="mt-1 truncate text-sm font-semibold" title={value}>{value}</div></div>;
}

function PostRow({ post, prominent, parties, color, onChange, onRemove }: {
  post: GovPost;
  prominent: boolean;
  parties: DerivedParliament["parties"];
  color: string | undefined;
  onChange: (patch: Partial<GovPost>) => void;
  onRemove: () => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  return (
    <li className="relative flex gap-3 overflow-hidden rounded-xl border border-border bg-card p-3 pl-4">
      <span className="absolute inset-y-0 left-0 w-1.5" style={{ background: color ?? "var(--muted)" }} />
      <div className="relative shrink-0">
        <button type="button" onClick={() => fileRef.current?.click()} className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted text-muted-foreground" aria-label={`Upload portrait for ${post.title}`}>
          {post.portrait ? <img src={post.portrait} alt={post.holder || post.title} className="h-full w-full object-cover" /> : <Camera className="h-5 w-5" />}
        </button>
        {post.portrait && <button type="button" onClick={() => onChange({ portrait: "" })} className="absolute -right-1.5 -top-1.5 rounded-full border border-border bg-card p-0.5" aria-label="Remove portrait"><X className="h-3 w-3" /></button>}
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={async (e) => {
          const f = e.target.files?.[0];
          if (f) onChange({ portrait: await toPortrait(f) });
          e.target.value = "";
        }} />
      </div>
      <div className="grid min-w-0 flex-1 gap-1.5">
        <Input value={post.title} onChange={(e) => onChange({ title: e.target.value })} className={prominent ? "h-8 font-display font-semibold" : "h-8 font-medium"} aria-label="Post title" />
        <div className="grid gap-1.5 sm:grid-cols-2">
          <Select value={post.partyId ?? NONE} onValueChange={(v) => onChange({ partyId: v === NONE ? null : v })}>
            <SelectTrigger className="h-8"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value={NONE}>Independent / vacant</SelectItem>
              {parties.map((p) => <SelectItem key={p.id} value={p.id}><span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} />{p.abbreviation} · {p.name}</span></SelectItem>)}
            </SelectContent>
          </Select>
          <Input value={post.holder} placeholder="Name (optional)" onChange={(e) => onChange({ holder: e.target.value })} className="h-8" aria-label="Office holder" />
        </div>
      </div>
      <Button variant="ghost" size="icon" className="h-7 w-7 shrink-0" aria-label={`Remove ${post.title}`} onClick={onRemove}><Trash2 /></Button>
    </li>
  );
}
