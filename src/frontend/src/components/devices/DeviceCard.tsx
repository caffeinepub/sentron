import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import type { Device } from "@/types";
import {
  Clock,
  MapPin,
  Pencil,
  Signal,
  Trash2,
  Wifi,
  WifiOff,
} from "lucide-react";
import { BatteryIndicator } from "./BatteryIndicator";

interface DeviceCardProps {
  device: Device;
  onEdit: (device: Device) => void;
  onDelete: (device: Device) => void;
}

function statusConfig(device: Device) {
  if (!device.isOnline)
    return {
      label: "Offline",
      cls: "bg-destructive/15 text-destructive border-destructive/30",
    };
  if (device.status === "leak_detected")
    return {
      label: "Leak Detected",
      cls: "bg-destructive/15 text-destructive border-destructive/30",
    };
  if (device.status === "warning")
    return {
      label: "Warning",
      cls: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
    };
  return { label: "Safe", cls: "bg-accent/15 text-accent border-accent/30" };
}

function formatLastSeen(ts: number): string {
  const diffMs = Date.now() - ts;
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return "Just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffH = Math.floor(diffMin / 60);
  if (diffH < 24) return `${diffH}h ago`;
  return `${Math.floor(diffH / 24)}d ago`;
}

export function DeviceCard({ device, onEdit, onDelete }: DeviceCardProps) {
  const { label, cls } = statusConfig(device);

  return (
    <Card
      data-ocid="device-card"
      className={cn(
        "relative overflow-hidden border transition-smooth hover:shadow-lg",
        device.isOnline
          ? "border-border hover:border-primary/40"
          : "border-destructive/20 opacity-80",
      )}
    >
      {/* Status accent strip */}
      <div
        className={cn(
          "absolute top-0 left-0 right-0 h-0.5",
          device.isOnline
            ? device.status === "leak_detected"
              ? "bg-destructive"
              : device.status === "warning"
                ? "bg-yellow-500"
                : "bg-accent"
            : "bg-destructive",
        )}
      />

      <CardHeader className="pb-3 pt-5 px-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-display font-semibold text-base text-foreground truncate">
              {device.name}
            </h3>
            <div className="flex items-center gap-1 mt-0.5 text-muted-foreground text-xs">
              <MapPin size={11} />
              <span>{device.location}</span>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <Badge
              variant="outline"
              className={cn(
                "text-[10px] font-semibold tracking-wide px-2 py-0.5 rounded-full",
                cls,
              )}
            >
              {label}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <Separator className="opacity-50" />

      <CardContent className="px-4 pt-3 pb-4 space-y-3">
        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2">
          {/* Online / Offline */}
          <div className="flex flex-col items-center gap-1 rounded-md bg-muted/40 px-2 py-2">
            {device.isOnline ? (
              <Wifi size={14} className="text-accent" />
            ) : (
              <WifiOff size={14} className="text-destructive" />
            )}
            <span className="text-[10px] text-muted-foreground">
              {device.isOnline ? "Online" : "Offline"}
            </span>
          </div>

          {/* Signal */}
          <div className="flex flex-col items-center gap-1 rounded-md bg-muted/40 px-2 py-2">
            <Signal
              size={14}
              className={
                device.isOnline ? "text-primary" : "text-muted-foreground"
              }
            />
            <span className="text-[10px] text-muted-foreground">
              {device.isOnline ? `${device.signalStrength}%` : "—"}
            </span>
          </div>

          {/* PPM */}
          <div className="flex flex-col items-center gap-1 rounded-md bg-muted/40 px-2 py-2">
            <span
              className={cn(
                "text-xs font-mono font-bold",
                device.ppmLevel > 500
                  ? "text-destructive"
                  : device.ppmLevel > 200
                    ? "text-yellow-400"
                    : "text-accent",
              )}
            >
              {device.ppmLevel}
            </span>
            <span className="text-[10px] text-muted-foreground">PPM</span>
          </div>
        </div>

        {/* Battery + last seen */}
        <div className="flex items-center justify-between">
          <BatteryIndicator level={device.batteryLevel} showLabel />
          <div className="flex items-center gap-1 text-muted-foreground text-xs">
            <Clock size={11} />
            <span>{formatLastSeen(device.lastSeen)}</span>
          </div>
        </div>

        {/* Pairing code */}
        <div className="rounded-md bg-muted/30 border border-border/60 px-3 py-2">
          <p className="text-[9px] font-semibold uppercase tracking-widest text-muted-foreground mb-1">
            Pairing Code
          </p>
          <code className="font-mono text-[11px] text-primary tracking-wide break-all">
            {device.id.toUpperCase()}
          </code>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-1">
          <Button
            data-ocid="device-edit-btn"
            variant="outline"
            size="sm"
            className="flex-1 gap-1.5 h-8 text-xs"
            onClick={() => onEdit(device)}
          >
            <Pencil size={12} />
            Edit
          </Button>
          <Button
            data-ocid="device-delete-btn"
            variant="outline"
            size="sm"
            className="gap-1.5 h-8 text-xs border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive"
            onClick={() => onDelete(device)}
          >
            <Trash2 size={12} />
            Delete
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
