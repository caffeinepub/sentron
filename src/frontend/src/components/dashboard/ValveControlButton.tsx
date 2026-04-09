import { Switch } from "@/components/ui/switch";
import { useToggleValve } from "@/hooks/use-backend";
import { useDeviceStore } from "@/store/devices";
import type { Device } from "@/types";
import { AlertTriangle, Loader2, ShieldCheck, ShieldOff } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface ValveControlButtonProps {
  device: Device;
}

export function ValveControlButton({ device }: ValveControlButtonProps) {
  const [confirmed, setConfirmed] = useState(false);
  const updateDevice = useDeviceStore((s) => s.updateDevice);
  const toggleValve = useToggleValve();

  const isOpen = device.valveStatus === "open";

  function handleToggle() {
    if (!confirmed && isOpen) {
      toast.warning("Enable verification toggle to confirm emergency shut-off");
      return;
    }

    toggleValve.mutate(
      { deviceId: device.id, close: isOpen },
      {
        onSuccess: () => {
          updateDevice(device.id, {
            valveStatus: isOpen ? "closed" : "open",
          });
          toast.success(
            isOpen
              ? `Valve closed on ${device.name}`
              : `Valve opened on ${device.name}`,
            { duration: 4000 },
          );
          setConfirmed(false);
        },
        onError: () => {
          toast.error("Failed to toggle valve — check device connection");
        },
      },
    );
  }

  return (
    <div
      className="rounded-xl border border-border bg-card p-5 flex flex-col gap-4"
      data-ocid="valve-control-section"
    >
      {/* Emergency shut-off button */}
      <button
        type="button"
        onClick={handleToggle}
        disabled={toggleValve.isPending || !device.isOnline}
        data-ocid="emergency-shutoff-btn"
        className={`
          w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg
          font-display font-bold text-sm tracking-[0.15em] uppercase transition-smooth
          disabled:opacity-50 disabled:cursor-not-allowed
          ${
            isOpen
              ? "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-[0_4px_24px_rgba(239,68,68,0.35)]"
              : "bg-accent/10 text-accent border border-accent/40 hover:bg-accent/20"
          }
        `}
      >
        {toggleValve.isPending ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : isOpen ? (
          <ShieldOff className="w-4 h-4" />
        ) : (
          <ShieldCheck className="w-4 h-4" />
        )}
        {toggleValve.isPending
          ? "Processing…"
          : isOpen
            ? "Emergency Shut-Off"
            : "Re-Open Valve"}
      </button>

      {/* Verification toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">
            Verification toggle activation
          </span>
        </div>
        <Switch
          checked={confirmed}
          onCheckedChange={setConfirmed}
          disabled={!device.isOnline}
          data-ocid="valve-confirm-toggle"
          aria-label="Confirm valve toggle"
        />
      </div>

      {!device.isOnline && (
        <p className="text-xs text-muted-foreground text-center">
          Device is offline — valve control unavailable
        </p>
      )}
    </div>
  );
}
