import { cn } from "@/lib/utils";

interface Props {
  name: string;
  spectrumLabel: string;
  ideologies: string[];
  size?: "sm" | "lg";
  className?: string;
}

/** Party name with the spectrum label and ideologies in progressively smaller text. */
export function PartyHeading({ name, spectrumLabel, ideologies, size = "sm", className }: Props) {
  return (
    <div className={cn("min-w-0", className)}>
      <div
        className={cn(
          "font-display font-semibold leading-tight text-foreground",
          size === "lg" ? "text-2xl" : "text-base",
        )}
      >
        {name || "Unnamed party"}
      </div>
      <div className={cn("font-medium text-primary", size === "lg" ? "mt-1 text-sm" : "mt-0.5 text-xs")}>
        {spectrumLabel}
      </div>
      {ideologies.length > 0 && (
        <div className={cn("leading-snug text-muted-foreground", size === "lg" ? "mt-1 text-xs" : "mt-0.5 text-[0.68rem]")}>
          {ideologies.join(" · ")}
        </div>
      )}
    </div>
  );
}
