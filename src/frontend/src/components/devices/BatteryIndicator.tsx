import { cn } from "@/lib/utils";

interface BatteryIndicatorProps {
  level: number; // 0–100
  showLabel?: boolean;
  className?: string;
}

export function BatteryIndicator({
  level,
  showLabel = false,
  className,
}: BatteryIndicatorProps) {
  const pct = Math.max(0, Math.min(100, level));

  const colorClass =
    pct <= 15 ? "bg-destructive" : pct <= 35 ? "bg-yellow-500" : "bg-accent";

  const segments = 4;
  const filled = Math.round((pct / 100) * segments);

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      {/* Battery shell */}
      <div className="relative flex items-center gap-0.5 rounded-sm border border-muted-foreground/40 p-0.5 h-4">
        {Array.from({ length: segments }, (_, i) => `seg-${i}`).map(
          (segKey, i) => (
            <div
              key={segKey}
              className={cn(
                "h-2 w-2.5 rounded-[1px] transition-all duration-300",
                i < filled ? colorClass : "bg-muted-foreground/20",
              )}
            />
          ),
        )}
        {/* Positive terminal nub */}
        <div className="absolute -right-[3px] top-1/2 -translate-y-1/2 w-[3px] h-2 rounded-r-sm bg-muted-foreground/40" />
      </div>
      {showLabel && (
        <span
          className={cn(
            "text-xs font-mono tabular-nums",
            pct <= 15
              ? "text-destructive"
              : pct <= 35
                ? "text-yellow-500"
                : "text-muted-foreground",
          )}
        >
          {pct}%
        </span>
      )}
    </div>
  );
}
