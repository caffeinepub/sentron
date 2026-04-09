import { cn } from "@/lib/utils";
import type { AlertSeverity, DeviceStatus } from "@/types";

interface StatusBadgeProps {
  status: DeviceStatus | AlertSeverity | "online" | "offline";
  label?: string;
  pulse?: boolean;
  size?: "sm" | "md";
  className?: string;
}

const statusConfig: Record<
  string,
  { dot: string; badge: string; label: string }
> = {
  safe: {
    dot: "bg-accent",
    badge: "bg-accent/15 text-accent border border-accent/30",
    label: "Safe",
  },
  online: {
    dot: "bg-accent",
    badge: "bg-accent/15 text-accent border border-accent/30",
    label: "Online",
  },
  warning: {
    dot: "bg-yellow-400",
    badge: "bg-yellow-400/15 text-yellow-400 border border-yellow-400/30",
    label: "Warning",
  },
  leak_detected: {
    dot: "bg-destructive",
    badge: "bg-destructive/15 text-destructive border border-destructive/30",
    label: "Leak Detected",
  },
  critical: {
    dot: "bg-destructive",
    badge: "bg-destructive/15 text-destructive border border-destructive/30",
    label: "Critical",
  },
  offline: {
    dot: "bg-muted-foreground",
    badge: "bg-muted/30 text-muted-foreground border border-muted",
    label: "Offline",
  },
  info: {
    dot: "bg-primary",
    badge: "bg-primary/15 text-primary border border-primary/30",
    label: "Info",
  },
};

export function StatusBadge({
  status,
  label,
  pulse,
  size = "md",
  className,
}: StatusBadgeProps) {
  const cfg = statusConfig[status] ?? statusConfig.offline;
  const displayLabel = label ?? cfg.label;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-mono font-medium tracking-wide",
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-xs",
        cfg.badge,
        className,
      )}
      data-ocid={`status-badge-${status}`}
    >
      <span
        className={cn(
          "rounded-full flex-shrink-0",
          size === "sm" ? "w-1.5 h-1.5" : "w-2 h-2",
          cfg.dot,
          pulse && status !== "offline" ? "animate-pulse" : "",
        )}
      />
      {displayLabel}
    </span>
  );
}
