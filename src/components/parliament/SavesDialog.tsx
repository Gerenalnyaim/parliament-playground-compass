import { useState } from "react";
import { Copy, FolderOpen, Pencil, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { SavesStore } from "@/hooks/use-saves";
import type { Parliament } from "@/lib/parliament/types";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  saves: SavesStore;
  parl: Parliament;
  onLoad: (p: Parliament) => void;
}

export function SavesDialog({ open, onOpenChange, saves, parl, onLoad }: Props) {
  const [name, setName] = useState("");
  const [renaming, setRenaming] = useState<string | null>(null);
  const [renameText, setRenameText] = useState("");
  const current = saves.current;

  const fail = () => toast.error("Browser storage is full — delete some saves first.");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] max-w-xl overflow-hidden p-0">
        <DialogHeader className="px-5 pt-5">
          <DialogTitle className="font-display text-2xl">My parliaments</DialogTitle>
          <DialogDescription>Saved in this browser. Keep as many as you like.</DialogDescription>
        </DialogHeader>
        <div className="space-y-2 px-5">
          {current && (
            <Button
              className="w-full"
              onClick={() => (saves.save(parl, current.name, current.id) ? toast.success(`Saved “${current.name}”`) : fail())}
            >
              <Save /> Save changes to “{current.name}”
            </Button>
          )}
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              const n = name.trim() || parl.name;
              if (saves.save(parl, n)) {
                toast.success(`Saved “${n}”`);
                setName("");
              } else fail();
            }}
          >
            <Input placeholder={parl.name} value={name} onChange={(e) => setName(e.target.value)} />
            <Button type="submit" variant={current ? "outline" : "default"}><Save /> Save as new</Button>
          </form>
        </div>
        <ul className="max-h-[50vh] space-y-2 overflow-y-auto px-5 pb-5">
          {saves.saves.length === 0 && (
            <li className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">No saved parliaments yet.</li>
          )}
          {saves.saves.map((s) => (
            <li
              key={s.id}
              data-current={s.id === saves.currentId}
              className="flex items-center gap-2 rounded-xl border border-border bg-card p-3 data-[current=true]:border-primary"
            >
              <div className="min-w-0 flex-1">
                {renaming === s.id ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      saves.rename(s.id, renameText.trim() || s.name);
                      setRenaming(null);
                    }}
                  >
                    <Input autoFocus className="h-8" value={renameText} onChange={(e) => setRenameText(e.target.value)} onBlur={() => setRenaming(null)} />
                  </form>
                ) : (
                  <>
                    <div className="truncate font-medium">{s.name}</div>
                    <div className="font-mono text-[0.65rem] text-muted-foreground">
                      {s.data.totalSeats} seats · {s.data.parties.length} parties · {new Date(s.savedAt).toLocaleString()}
                    </div>
                  </>
                )}
              </div>
              <Button size="sm" variant="outline" onClick={() => { onLoad(s.data); saves.select(s.id); onOpenChange(false); }}>
                <FolderOpen /> Open
              </Button>
              <Button size="icon" variant="ghost" className="h-8 w-8" aria-label="Rename" onClick={() => { setRenaming(s.id); setRenameText(s.name); }}>
                <Pencil />
              </Button>
              <Button size="icon" variant="ghost" className="h-8 w-8" aria-label="Duplicate" onClick={() => saves.duplicate(s.id)}>
                <Copy />
              </Button>
              <Button size="icon" variant="ghost" className="h-8 w-8" aria-label="Delete" onClick={() => { if (confirm(`Delete “${s.name}”?`)) saves.remove(s.id); }}>
                <Trash2 />
              </Button>
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
