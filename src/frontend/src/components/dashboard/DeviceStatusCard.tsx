import { Badge } from "@/components/ui/badge";
import type { Device } from "@/types";
import {
  Activity,
  BatteryLow,
  BatteryMedium,
  Clock,
  Wifi,
  WifiOff,
} from "lucide-react";
import { GasPpmGauge } from "./GasPpmGauge";

interface DeviceStatusCardProps {
  device: Device;
}

function formatLastSeen(ts: number): string {
  const secs = Math.floor((Date.now() - ts) / 1000);
  if (secs < 60) return `${secs}s ago`;
  const mins = Math.floor(secs / 60);
  if (mins < 60) return `${mins} min${mins > 1 ? "s" : ""} ago`;
  const hrs = Math.floor(mins / 60);
  return `${hrs} hr${hrs > 1 ? "s" : ""} ago`;
}

export function DeviceStatusCard({ device }: DeviceStatusCardProps) {
  const isLeak = device.status === "leak_detected";
  const isWarning = device.status === "warning";
  const isOffline = !device.isOnline;

  const statusLabel = isLeak
    ? "LEAK DETECTED"
    : isWarning
      ? "WARNING"
      : isOffline
        ? "OFFLINE"
        : "SAFE";

  const statusClass = isLeak
    ? "bg-destructive text-destructive-foreground shadow-[0_0_16px_rgba(239,68,68,0.5)]"
    : isWarning
      ? "bg-warning text-warning-foreground"
      : isOffline
        ? "bg-muted text-muted-foreground"
        : "bg-accent text-accent-foreground shadow-[0_0_16px_rgba(34,197,94,0.4)]";

  const batteryIcon = device.batteryLevel < 25 ? BatteryLow : BatteryMedium;
  const BatteryIcon = batteryIcon;

  const batteryColor =
    device.batteryLevel < 25
      ? "text-destructive"
      : device.batteryLevel < 50
        ? "text-yellow-400"
        : "text-accent";

  return (
    <div
      className="rounded-xl border border-border bg-card p-5 flex flex-col gap-4"
      data-ocid="device-status-card"
    >
      {/* Header row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {device.isOnline ? (
            <Wifi className="text-accent w-4 h-4" />
          ) : (
            <WifiOff className="text-muted-foreground w-4 h-4" />
          )}
          <span
            className={`text-xs font-mono font-semibold tracking-widest uppercase ${
              device.isOnline ? "text-accent" : "text-muted-foreground"
            }`}
          >
            {device.isOnline ? "ONLINE" : "OFFLINE"}
          </span>
        </div>
        <div className="flex items-center gap-1 text-muted-foreground text-xs">
          <Clock className="w-3 h-3" />
          <span>Last reading {formatLastSeen(device.lastSeen)}</span>
        </div>
      </div>

      {/* Gauge */}
      <div className="flex items-center justify-center">
        <GasPpmGauge ppm={device.ppmLevel} />
      </div>

      {/* Status badge */}
      <div className="flex justify-center">
        <span
          className={`inline-flex items-center justify-center px-8 py-2 rounded-lg font-display font-bold text-sm tracking-widest uppercase transition-smooth ${statusClass}`}
          data-ocid="device-status-badge"
        >
          {statusLabel}
        </span>
      </div>

      {/* Device health row */}
      <div className="flex items-center justify-between gap-4 pt-1 border-t border-border">
        {/* Battery */}
        <div className="flex items-center gap-2">
          <BatteryIcon className={`w-4 h-4 ${batteryColor}`} />
          <div className="flex flex-col gap-0.5">
            <span className="text-xs text-muted-foreground">Battery</span>
            <div className="flex items-center gap-1.5">
              <div className="h-1.5 w-20 bg-muted rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-smooth ${
                    device.batteryLevel < 25
                      ? "bg-destructive"
                      : device.batteryLevel < 50
                        ? "bg-yellow-400"
                        : "bg-accent"
                  }`}
                  style={{ width: `${device.batteryLevel}%` }}
                />
              </div>
              <span
                className={`text-xs font-mono font-semibold ${batteryColor}`}
              >
                {device.batteryLevel}%
              </span>
            </div>
          </div>
        </div>

        {/* Signal */}
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-primary" />
          <div className="flex flex-col gap-0.5">
            <span className="text-xs text-muted-foreground">Signal</span>
            <div className="flex items-center gap-1.5">
              <div className="h-1.5 w-20 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary transition-smooth"
                  style={{ width: `${device.signalStrength}%` }}
                />
              </div>
              <span className="text-xs font-mono font-semibold text-primary">
                {device.signalStrength}%
              </span>
            </div>
          </div>
        </div>

        {/* Valve status */}
        <div className="flex flex-col gap-0.5 items-end">
          <span className="text-xs text-muted-foreground">Valve</span>
          <Badge
            variant={
              device.valveStatus === "closed" ? "destructive" : "outline"
            }
            className="text-xs font-mono uppercase tracking-wider"
          >
            {device.valveStatus}
          </Badge>
        </div>
      </div>
    </div>
  );
}
