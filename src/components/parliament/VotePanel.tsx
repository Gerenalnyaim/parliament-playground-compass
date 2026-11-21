import { useMemo, useState } from "react";
import { Gavel, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { ISSUES, ISSUE_BY_ID, type Issue } from "@/lib/parliament/issues";
import type { DerivedParliament } from "@/lib/parliament/derive";
import { PASS_RULE_LABELS, billPasses, partyVote, type PassRule, type VoteChoice } from "@/lib/parliament/vote";
import type { Parliament } from "@/lib/parliament/types";
import { cn } from "@/lib/utils";

const NEXT: Record<VoteChoice, VoteChoice> = { yes: "no", no: "abstain", abstain: "yes" };
const LABEL: Record<VoteChoice, string> = { yes: "Aye", no: "No", abstain: "Abstain" };

export function VotePanel({ parl, derived }: { parl: Parliament; derived: DerivedParliament }) {
  const [issueId, setIssueId] = useState("environment");
  const [proposal, setProposal] = useState(-60);
  const [statusQuo, setStatusQuo] = useState(0);
  const [rule, setRule] = useState<PassRule>("simple");
  const [overrides, setOverrides] = useState<Record<string, VoteChoice>>({});

  const issue = ISSUE_BY_ID[issueId] ?? (ISSUES[0] as Issue);

  const votes = useMemo(
    () =>
      derived.parties
        .filter((p) => p.effectiveSeats > 0)
        .sort((a, b) => a.score - b.score)
        .map((p) => {
          const auto = partyVote(p.positions[issueId] ?? 0, proposal, statusQuo);
          return { party: p, auto, choice: overrides[p.id] ?? auto };
        }),
    [derived.parties, issueId, proposal, statusQuo, overrides],
  );

  const tally = votes.reduce(
    (t, v) => ({ ...t, [v.choice]: t[v.choice] + v.party.effectiveSeats }),
    { yes: 0, no: 0, abstain: 0 },
  );
  const passed = billPasses(tally, derived.votingSeats, rule);
  const total = Math.max(1, tally.yes + tally.no + tally.abstain);
  const direction = proposal < statusQuo ? issue.min : issue.max;

  return (
    <div className="space-y-5">
      <div className="grid gap-4">
        <div className="grid gap-1.5">
          <Label>Bill topic</Label>
          <Select value={issueId} onValueChange={(v) => { setIssueId(v); setOverrides({}); }}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {ISSUES.map((i) => <SelectItem key={i.id} value={i.id}>{i.title} — {i.question}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <PositionSlider label="The bill proposes" value={proposal} onChange={setProposal} min={issue.min} max={issue.max} />
        <PositionSlider label="Current law (status quo)" value={statusQuo} onChange={setStatusQuo} min={issue.min} max={issue.max} muted />
        <div className="grid gap-1.5">
          <Label>Needed to pass</Label>
          <Select value={rule} onValueChange={(v) => setRule(v as PassRule)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {(Object.keys(PASS_RULE_LABELS) as PassRule[]).map((r) => <SelectItem key={r} value={r}>{PASS_RULE_LABELS[r]}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="panel overflow-hidden">
        <div className="border-b border-border p-4">
          <div className="eyebrow">Division · {issue.title} Bill</div>
          <div className="mt-1 font-display text-lg font-semibold leading-snug">
            {proposal === statusQuo ? "The bill changes nothing" : `A bill to move towards “${direction}”`}
          </div>
          <div className="mt-3 flex h-3 overflow-hidden rounded-sm">
            <div className="bg-yes transition-all" style={{ width: `${(tally.yes / total) * 100}%` }} />
            <div className="bg-abstain transition-all" style={{ width: `${(tally.abstain / total) * 100}%` }} />
            <div className="bg-no transition-all" style={{ width: `${(tally.no / total) * 100}%` }} />
          </div>
          <div className="mt-2 flex items-center justify-between gap-2 font-mono text-xs">
            <span className="text-yes">Ayes {tally.yes}</span>
            <span className="text-muted-foreground">Abstain {tally.abstain}</span>
            <span className="text-no">Noes {tally.no}</span>
          </div>
        </div>
        <div className={cn("flex items-center gap-2 p-4 font-display text-xl font-semibold", passed ? "text-yes" : "text-no")}>
          <Gavel className="h-5 w-5" />
          {passed ? "The Ayes have it — bill passes" : "The Noes have it — bill fails"}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <div className="eyebrow">How each party votes · tap to whip</div>
          {Object.keys(overrides).length > 0 && (
            <Button variant="ghost" size="sm" onClick={() => setOverrides({})}><RotateCcw /> Reset</Button>
          )}
        </div>
        <ul className="divide-y divide-border rounded-xl border border-border bg-card">
          {votes.map(({ party, choice, auto }) => (
            <li key={party.id} className="flex items-center gap-3 px-3 py-2">
              <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: party.color }} />
              <span className="min-w-0 flex-1 truncate text-sm font-medium">{party.name}</span>
              <span className="font-mono text-xs text-muted-foreground">{party.effectiveSeats}</span>
              <button
                type="button"
                onClick={() => setOverrides((o) => ({ ...o, [party.id]: NEXT[choice] }))}
                className={cn(
                  "w-20 rounded-full px-2 py-1 text-xs font-semibold text-primary-foreground",
                  choice === "yes" && "bg-yes",
                  choice === "no" && "bg-no",
                  choice === "abstain" && "bg-abstain",
                  choice !== auto && "ring-2 ring-brass ring-offset-1 ring-offset-card",
                )}
              >
                {LABEL[choice]}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function PositionSlider({
  label, value, onChange, min, max, muted,
}: { label: string; value: number; onChange: (v: number) => void; min: string; max: string; muted?: boolean }) {
  return (
    <div className={cn("grid gap-1.5", muted && "opacity-80")}>
      <div className="flex items-baseline justify-between">
        <Label>{label}</Label>
        <span className="font-mono text-xs text-muted-foreground">{value > 0 ? `+${value}` : value}</span>
      </div>
      <Slider value={[value]} min={-100} max={100} step={5} onValueChange={([v = 0]) => onChange(v)} />
      <div className="flex justify-between text-[0.7rem] text-muted-foreground"><span>{min}</span><span>{max}</span></div>
    </div>
  );
}
