import { useState } from "react";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { TEMPLATES, TEMPLATE_CATEGORIES, type TemplateCategory } from "@/lib/parliament/templates";
import type { Parliament } from "@/lib/parliament/types";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPick: (p: Parliament) => void;
}

export function TemplatesDialog({ open, onOpenChange, onPick }: Props) {
  const [cat, setCat] = useState<TemplateCategory>("modern");
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();
  const list = TEMPLATES.filter(
    (t) => (query ? true : t.category === cat) && (`${t.title} ${t.subtitle}`.toLowerCase().includes(query)),
  );
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] max-w-2xl overflow-hidden p-0">
        <DialogHeader className="px-5 pt-5">
          <DialogTitle className="font-display text-2xl">Templates</DialogTitle>
          <DialogDescription>Start from a real, historical or fictional parliament. This replaces the current chamber.</DialogDescription>
        </DialogHeader>
        <div className="space-y-3 px-5">
          <Input placeholder="Search countries and scenarios…" value={q} onChange={(e) => setQ(e.target.value)} />
          {!query && (
            <div className="grid grid-cols-3 gap-1 rounded-lg bg-secondary p-1">
              {TEMPLATE_CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  data-active={cat === c.id}
                  onClick={() => setCat(c.id)}
                  className="rounded-md px-2 py-1.5 text-xs font-medium text-muted-foreground data-[active=true]:bg-card data-[active=true]:text-foreground data-[active=true]:shadow-sm sm:text-sm"
                >
                  {c.label}
                </button>
              ))}
            </div>
          )}
        </div>
        <ul className="grid max-h-[55vh] gap-2 overflow-y-auto px-5 pb-5 sm:grid-cols-2">
          {list.map((t) => (
            <li key={t.id}>
              <button
                type="button"
                onClick={() => {
                  onPick(t.make());
                  onOpenChange(false);
                }}
                className="w-full rounded-xl border border-border bg-card p-3 text-left transition-all hover:border-primary hover:shadow-lift"
              >
                <div className="font-display font-semibold leading-tight">{t.title}</div>
                <div className="mt-0.5 text-xs text-muted-foreground">{t.subtitle}</div>
              </button>
            </li>
          ))}
          {list.length === 0 && <li className="text-sm text-muted-foreground">No templates match.</li>}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
