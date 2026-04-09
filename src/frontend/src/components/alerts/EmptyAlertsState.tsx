import { ShieldCheck } from "lucide-react";

interface EmptyAlertsStateProps {
  filtered?: boolean;
}

export function EmptyAlertsState({ filtered = false }: EmptyAlertsStateProps) {
  return (
    <div
      className="flex flex-col items-center justify-center py-16 px-4 text-center"
      data-ocid="empty-alerts-state"
    >
      <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center mb-4">
        <ShieldCheck className="w-8 h-8 text-accent" />
      </div>
      <h3 className="font-display font-semibold text-foreground text-lg mb-1">
        {filtered ? "No matching alerts" : "All Clear"}
      </h3>
      <p className="text-sm text-muted-foreground max-w-xs">
        {filtered
          ? "Try adjusting your filters to see more alerts."
          : "No gas leak alerts have been recorded. Your home is safe and all sensors are reporting normally."}
      </p>
    </div>
  );
}
