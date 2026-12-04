import { RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DEFAULT_LABELS, SPECTRUM, resolveLabels } from "@/lib/parliament/compass";
import type { CompassLabels } from "@/lib/parliament/types";

interface Props {
  labels: CompassLabels;
  onChange: (labels: CompassLabels) => void;
}

/** Rename the compass axes and the seven spectrum steps (e.g. "Left" → "Malenyevism"). */
export function LabelsEditor({ labels, onChange }: Props) {
  const resolved = resolveLabels(labels);
  const setStep = (i: number, v: string) => {
    const spectrum = [...labels.spectrum];
    spectrum[i] = v;
    onChange({ ...labels, spectrum });
  };
  const axes = [
    ["left", "Left side"],
    ["right", "Right side"],
    ["top", "Top"],
    ["bottom", "Bottom"],
  ] as const;

  return (
    <div className="panel space-y-4 p-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-lg font-semibold">Compass words</h3>
          <p className="text-xs text-muted-foreground">Rename the spectrum and the compass edges. Every party label updates.</p>
        </div>
        <Button variant="ghost" size="sm" onClick={() => onChange({ ...DEFAULT_LABELS, spectrum: [...DEFAULT_LABELS.spectrum] })}>
          <RotateCcw /> Reset
        </Button>
      </div>
      <div>
        <div className="eyebrow mb-2">Spectrum, from far left to far right</div>
        <div className="grid gap-2 sm:grid-cols-2">
          {SPECTRUM.map((def, i) => (
            <div key={def} className="grid gap-1">
              <Label htmlFor={`spec-${i}`} className="text-[0.68rem] text-muted-foreground">{def}</Label>
              <Input id={`spec-${i}`} value={resolved.spectrum[i] ?? ""} placeholder={def} onChange={(e) => setStep(i, e.target.value)} />
            </div>
          ))}
        </div>
      </div>
      <div>
        <div className="eyebrow mb-2">Compass edges</div>
        <div className="grid grid-cols-2 gap-2">
          {axes.map(([key, title]) => (
            <div key={key} className="grid gap-1">
              <Label htmlFor={`axis-${key}`} className="text-[0.68rem] text-muted-foreground">{title}</Label>
              <Input
                id={`axis-${key}`}
                value={resolved[key]}
                placeholder={DEFAULT_LABELS[key]}
                onChange={(e) => onChange({ ...labels, [key]: e.target.value })}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
