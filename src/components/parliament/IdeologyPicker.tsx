import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, GripVertical, Search, Sparkles, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { IDEOLOGIES, IDEOLOGY_BY_NAME, IDEOLOGY_GROUPS } from "@/lib/parliament/ideologies";
import { moveItem } from "@/lib/parliament/ideology-order";

interface Props {
  ideologies: string[];
  onChange: (ideologies: string[]) => void;
  onSuggest?: () => void;
}

/** Shared searchable, reorderable ideology editor for both parties and blocs. */
export function IdeologyPicker({ ideologies, onChange, onSuggest }: Props) {
  const [query, setQuery] = useState("");
  const [dragIdx, setDragIdx] = useState<number | null>(null);

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return IDEOLOGY_GROUPS.map((group) => ({
      group,
      items: IDEOLOGIES.filter((i) => i.group === group && (!q || i.name.toLowerCase().includes(q))),
    })).filter((g) => g.items.length);
  }, [query]);

  const toggle = (name: string) =>
    onChange(ideologies.includes(name) ? ideologies.filter((i) => i !== name) : [...ideologies, name]);
  const move = (from: number, to: number) => onChange(moveItem(ideologies, from, to));

  return (
    <div>
      {ideologies.length > 0 && (
        <>
          <ol className="mb-1.5 flex flex-wrap gap-1.5">
            {ideologies.map((name, idx) => (
              <li
                key={name}
                draggable
                onDragStart={() => setDragIdx(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragIdx !== null && dragIdx !== idx) move(dragIdx, idx);
                  setDragIdx(null);
                }}
                onDragEnd={() => setDragIdx(null)}
                data-dragging={dragIdx === idx}
                className="inline-flex cursor-grab items-center rounded-full bg-primary py-0.5 pl-1 pr-0.5 text-xs font-medium text-primary-foreground data-[dragging=true]:opacity-50"
              >
                <GripVertical className="h-3 w-3 opacity-60" aria-hidden />
                <button type="button" aria-label={`Move ${name} earlier`} disabled={idx === 0} onClick={() => move(idx, idx - 1)} className="rounded-full p-0.5 disabled:opacity-30">
                  <ChevronLeft className="h-3 w-3" />
                </button>
                <span className="px-0.5">{name}</span>
                <button type="button" aria-label={`Move ${name} later`} disabled={idx === ideologies.length - 1} onClick={() => move(idx, idx + 1)} className="rounded-full p-0.5 disabled:opacity-30">
                  <ChevronRight className="h-3 w-3" />
                </button>
                <button type="button" aria-label={`Remove ${name}`} onClick={() => toggle(name)} className="rounded-full p-0.5 hover:bg-primary-foreground/20">
                  <X className="h-3 w-3" />
                </button>
              </li>
            ))}
          </ol>
          <p className="mb-3 text-[0.68rem] text-muted-foreground">Drag or use the arrows to change the order. The first ideology is shown first.</p>
        </>
      )}
      <div className="relative mb-3">
        <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${IDEOLOGIES.length} ideologies…`} className="pl-8" aria-label="Search ideologies" />
      </div>
      <div className="max-h-72 space-y-3 overflow-y-auto rounded-lg border border-border bg-background p-3">
        {filteredGroups.map(({ group, items }) => (
          <div key={group}>
            <div className="mb-1.5 text-[0.68rem] font-semibold uppercase tracking-wider text-muted-foreground">{group}</div>
            <div className="flex flex-wrap gap-1.5">
              {items.map((i) => {
                const active = ideologies.includes(i.name);
                return (
                  <button
                    key={i.name}
                    type="button"
                    onClick={() => toggle(i.name)}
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
        {query.trim() && !filteredGroups.length && (
          <button
            type="button"
            className="text-sm text-primary underline-offset-2 hover:underline"
            onClick={() => {
              toggle(query.trim());
              setQuery("");
            }}
          >
            Add custom ideology "{query.trim()}"
          </button>
        )}
      </div>
      {onSuggest && (
        <Button variant="outline" size="sm" className="mt-3" disabled={!ideologies.some((n) => IDEOLOGY_BY_NAME[n])} onClick={onSuggest}>
          <Sparkles /> Set positions from ideologies
        </Button>
      )}
    </div>
  );
}
