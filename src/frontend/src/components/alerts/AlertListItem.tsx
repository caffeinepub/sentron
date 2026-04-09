import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Alert, AlertSeverity } from "@/types";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Cpu,
  Flame,
  Info,
} from "lucide-react";

interface AlertListItemProps {
  alert: Alert;
  onDismiss: (id: string) => void;
}

function severityIcon(severity: AlertSeverity) {
  if (severity === "critical")
    return <Flame className="w-4 h-4 text-destructive" />;
  if (severity === "warning")
    return <AlertTriangle className="w-4 h-4 text-yellow-400" />;
  return <Info className="w-4 h-4 text-primary" />;
}

function formatTimestamp(ts: number): string {
  const diff = Date.now() - ts;
  if (diff < 60_000) return "Just now";
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)}m ago`;
  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)}h ago`;
  return new Date(ts).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function AlertListItem({ alert, onDismiss }: AlertListItemProps) {
  const isResolved = alert.acknowledged;

  const borderClass =
    alert.severity === "critical" && !isResolved
      ? "border-l-destructive bg-destructive/5"
      : isResolved
        ? "border-l-accent bg-accent/5"
        : alert.severity === "warning"
          ? "border-l-yellow-500 bg-yellow-500/5"
          : "border-l-primary bg-primary/5";

  const badgeClass =
    alert.severity === "critical" && !isResolved
      ? "bg-destructive/20 text-destructive border-destructive/30"
      : isResolved
        ? "bg-accent/20 text-accent border-accent/30"
        : alert.severity === "warning"
          ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
          : "bg-primary/20 text-primary border-primary/30";

  return (
    <div
      className={`border-l-4 ${borderClass} rounded-r-md p-4 flex items-start gap-3 transition-smooth`}
      data-ocid="alert-list-item"
    >
      {/* Icon */}
      <div className="mt-0.5 flex-shrink-0">
        {isResolved ? (
          <CheckCircle2 className="w-4 h-4 text-accent" />
        ) : (
          severityIcon(alert.severity)
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <span className="text-sm font-display font-semibold text-foreground truncate">
            {alert.deviceName}
          </span>
          <Badge
            variant="outline"
            className={`text-xs px-2 py-0 ${badgeClass}`}
          >
            {isResolved ? "Resolved" : alert.severity.toUpperCase()}
          </Badge>
        </div>

        <p className="text-sm text-muted-foreground break-words">
          {alert.message}
        </p>

        <div className="flex flex-wrap items-center gap-3 mt-2">
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            {formatTimestamp(alert.timestamp)}
          </span>
          {alert.ppmLevel !== undefined && (
            <span className="flex items-center gap-1 text-xs text-muted-foreground font-mono">
              <Cpu className="w-3 h-3" />
              {alert.ppmLevel} ppm
            </span>
          )}
        </div>
      </div>

      {/* Dismiss */}
      {!isResolved && (
        <Button
          size="sm"
          variant="ghost"
          className="text-xs text-muted-foreground hover:text-foreground flex-shrink-0"
          onClick={() => onDismiss(alert.id)}
          data-ocid="alert-dismiss-btn"
          aria-label="Dismiss alert"
        >
          Resolve
        </Button>
      )}
    </div>
  );
}
