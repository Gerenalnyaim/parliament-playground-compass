import { useRef } from "react";
import { Camera, Plus, RotateCcw, Shuffle, Trash2, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { DerivedParliament } from "@/lib/parliament/derive";
import { GOVERNMENT_SYSTEMS, defaultPosts, distributePosts, postsByParty } from "@/lib/parliament/government";
import { uid } from "@/lib/parliament/names";
import type { GovPost, Government, Parliament } from "@/lib/parliament/types";

interface Props {
  parl: Parliament;
  derived: DerivedParliament;
  onChange: (gov: Government) => void;
}

const NONE = "__none";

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
  const sorted = [...derived.parties].sort((a, b) => Number(b.inCoalition) - Number(a.inCoalition) || a.score - b.score);

  const setPost = (id: string, patch: Partial<GovPost>) =>
    onChange({ ...gov, posts: gov.posts.map((p) => (p.id === id ? { ...p, ...patch } : p)) });

  const shareOut = () => {
    const pool = derived.parties.filter((p) => p.inCoalition);
    onChange(distributePosts(gov, (pool.length ? pool : derived.parties).map((p) => ({ id: p.id, seats: p.effectiveSeats }))));
  };

  return (
    <div className="space-y-5">
      <div className="panel space-y-3 p-4">
        <div className="grid gap-1.5">
          <Label>Government structure</Label>
          <Select value={gov.system} onValueChange={(v) => onChange({ ...gov, system: v })}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {GOVERNMENT_SYSTEMS.map((s) => (
                <SelectItem key={s.id} value={s.id}>{s.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="outline" onClick={() => onChange({ ...gov, posts: defaultPosts(gov.system) })}>
            <RotateCcw /> Typical posts for this structure
          </Button>
          <Button size="sm" variant="outline" onClick={shareOut}>
            <Shuffle /> Share posts by seats
          </Button>
        </div>
        {Object.keys(counts).length > 0 && (
          <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs">
            {Object.entries(counts).map(([id, n]) => {
              const p = byId.get(id);
              if (!p) return null;
              return (
                <span key={id} className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} />
                  <span className="font-medium">{p.abbreviation}</span>
                  <span className="font-mono text-muted-foreground">{n}</span>
                </span>
              );
            })}
          </div>
        )}
      </div>

      <ul className="space-y-2">
        {gov.posts.map((post, i) => (
          <PostRow
            key={post.id}
            post={post}
            first={i === 0}
            parties={sorted}
            color={post.partyId ? byId.get(post.partyId)?.color : undefined}
            onChange={(patch) => setPost(post.id, patch)}
            onRemove={() => onChange({ ...gov, posts: gov.posts.filter((p) => p.id !== post.id) })}
          />
        ))}
      </ul>
      <Button
        variant="outline"
        className="w-full"
        onClick={() => onChange({ ...gov, posts: [...gov.posts, { id: uid(), title: "Minister of ", partyId: null, holder: "", portrait: "", group: "cabinet" }] })}
      >
        <Plus /> Add post
      </Button>
    </div>
  );
}

function PostRow({
  post,
  first,
  parties,
  color,
  onChange,
  onRemove,
}: {
  post: GovPost;
  first: boolean;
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
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted text-muted-foreground"
          aria-label="Upload portrait"
        >
          {post.portrait ? <img src={post.portrait} alt={post.holder || post.title} className="h-full w-full object-cover" /> : <Camera className="h-5 w-5" />}
        </button>
        {post.portrait && (
          <button
            type="button"
            onClick={() => onChange({ portrait: "" })}
            className="absolute -right-1.5 -top-1.5 rounded-full border border-border bg-card p-0.5"
            aria-label="Remove portrait"
          >
            <X className="h-3 w-3" />
          </button>
        )}
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            if (f) onChange({ portrait: await toPortrait(f) });
            e.target.value = "";
          }}
        />
      </div>
      <div className="grid min-w-0 flex-1 gap-1.5">
        <Input
          value={post.title}
          onChange={(e) => onChange({ title: e.target.value })}
          className={first ? "h-8 font-display font-semibold" : "h-8 font-medium"}
          aria-label="Post title"
        />
        <div className="grid gap-1.5 sm:grid-cols-2">
          <Select value={post.partyId ?? NONE} onValueChange={(v) => onChange({ partyId: v === NONE ? null : v })}>
            <SelectTrigger className="h-8"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value={NONE}>Independent / vacant</SelectItem>
              {parties.map((p) => (
                <SelectItem key={p.id} value={p.id}>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} />
                    {p.abbreviation} · {p.name}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            value={post.holder}
            placeholder="Name (optional)"
            onChange={(e) => onChange({ holder: e.target.value })}
            className="h-8"
            aria-label="Office holder"
          />
        </div>
      </div>
      <Button variant="ghost" size="icon" className="h-7 w-7 shrink-0" aria-label="Remove post" onClick={onRemove}>
        <Trash2 />
      </Button>
    </li>
  );
}
