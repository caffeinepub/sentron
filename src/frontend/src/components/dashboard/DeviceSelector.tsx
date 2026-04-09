import { useDeviceStore } from "@/store/devices";
import type { Device } from "@/types";
import {
  Activity,
  BatteryLow,
  ChevronDown,
  MapPin,
  Wifi,
  WifiOff,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

function DeviceOption({
  device,
  selected,
  onSelect,
}: {
  device: Device;
  selected: boolean;
  onSelect: () => void;
}) {
  const statusColor =
    device.status === "leak_detected"
      ? "text-destructive"
      : device.status === "warning"
        ? "text-yellow-400"
        : !device.isOnline
          ? "text-muted-foreground"
          : "text-accent";

  const dotClass =
    device.status === "leak_detected"
      ? "bg-destructive shadow-[0_0_6px_rgba(239,68,68,0.8)]"
      : device.status === "warning"
        ? "bg-yellow-400"
        : !device.isOnline
          ? "bg-muted-foreground"
          : "bg-accent shadow-[0_0_6px_rgba(34,197,94,0.7)]";

  return (
    <button
      type="button"
      onClick={onSelect}
      data-ocid={`device-option-${device.id}`}
      className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-smooth text-left hover:bg-muted/50 ${
        selected
          ? "bg-primary/10 border border-primary/30"
          : "border border-transparent"
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${dotClass}`} />
        <div className="min-w-0">
          <p className="text-sm font-semibold text-foreground truncate">
            {device.name}
          </p>
          <div className="flex items-center gap-1 text-muted-foreground text-xs">
            <MapPin className="w-3 h-3" />
            <span>{device.location}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0 ml-2">
        <span
          className={`text-xs font-mono font-semibold uppercase tracking-wider ${statusColor}`}
        >
          {device.status === "leak_detected"
            ? "LEAK"
            : device.status.toUpperCase()}
        </span>
        {device.isOnline ? (
          <Wifi className="w-3.5 h-3.5 text-accent" />
        ) : (
          <WifiOff className="w-3.5 h-3.5 text-muted-foreground" />
        )}
      </div>
    </button>
  );
}

export function DeviceSelector() {
  const { devices, selectedDeviceId, selectDevice } = useDeviceStore();
  const [open, setOpen] = useState(false);

  const selected = devices.find((d) => d.id === selectedDeviceId) ?? devices[0];

  const onlineCount = devices.filter((d) => d.isOnline).length;
  const leakCount = devices.filter((d) => d.status === "leak_detected").length;

  return (
    <div className="relative" data-ocid="device-selector">
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        data-ocid="device-selector-trigger"
        className="w-full flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 transition-smooth hover:border-primary/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <div className="flex items-center gap-3 min-w-0">
          <Activity className="w-4 h-4 text-primary flex-shrink-0" />
          <div className="min-w-0 text-left">
            <p className="text-sm font-semibold text-foreground truncate">
              {selected?.name ?? "Select device"}
            </p>
            <p className="text-xs text-muted-foreground">
              {onlineCount}/{devices.length} online
              {leakCount > 0 && (
                <span className="ml-2 text-destructive font-semibold">
                  · {leakCount} leak{leakCount > 1 ? "s" : ""}
                </span>
              )}
            </p>
          </div>
        </div>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </motion.div>
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute top-full mt-2 left-0 right-0 z-30 rounded-xl border border-border bg-popover shadow-xl p-2 flex flex-col gap-1"
          >
            {devices.map((device) => (
              <DeviceOption
                key={device.id}
                device={device}
                selected={device.id === selectedDeviceId}
                onSelect={() => {
                  selectDevice(device.id);
                  setOpen(false);
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
