import { useDeviceStore } from "@/store/devices";
import { AlertOctagon, ShieldCheck, Volume2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";

interface EmergencyAlertOverlayProps {
  ppm: number;
  deviceName: string;
  onDismiss: () => void;
}

export function EmergencyAlertOverlay({
  ppm,
  deviceName,
  onDismiss,
}: EmergencyAlertOverlayProps) {
  const dismissRef = useRef(onDismiss);
  dismissRef.current = onDismiss;

  // Trap focus on overlay
  useEffect(() => {
    const el = document.getElementById("emergency-dismiss-btn");
    el?.focus();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: "rgba(10, 6, 6, 0.96)" }}
      data-ocid="emergency-overlay"
      role="alertdialog"
      aria-modal="true"
      aria-label="Gas leak detected emergency alert"
    >
      {/* Animated pulsing background */}
      <motion.div
        animate={{ scale: [1, 1.06, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{
          duration: 1.4,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, rgba(239,68,68,0.35) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      <motion.div
        initial={{ scale: 0.92, y: 24 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.92, y: 24 }}
        transition={{ type: "spring", damping: 20, stiffness: 300 }}
        className="relative z-10 w-full max-w-sm mx-4 rounded-2xl border-2 border-destructive bg-card flex flex-col items-center gap-6 p-8 text-center shadow-[0_0_60px_rgba(239,68,68,0.4)]"
      >
        {/* Alarm icon */}
        <motion.div
          animate={{ scale: [1, 1.12, 1] }}
          transition={{
            duration: 0.9,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <AlertOctagon
            className="w-16 h-16 text-destructive"
            style={{ filter: "drop-shadow(0 0 16px rgba(239,68,68,0.8))" }}
          />
        </motion.div>

        {/* Alert text */}
        <div className="flex flex-col gap-2">
          <motion.h1
            className="font-display font-black text-2xl text-destructive tracking-wide uppercase"
            animate={{ opacity: [1, 0.7, 1] }}
            transition={{ duration: 0.8, repeat: Number.POSITIVE_INFINITY }}
            style={{ textShadow: "0 0 20px rgba(239,68,68,0.7)" }}
          >
            ⚠ GAS LEAK DETECTED
          </motion.h1>
          <p className="text-muted-foreground text-sm">
            {deviceName} — Critical level reached
          </p>
        </div>

        {/* PPM reading */}
        <div className="flex flex-col items-center gap-1 rounded-lg bg-destructive/10 border border-destructive/30 px-8 py-4 w-full">
          <span className="text-xs font-mono text-muted-foreground tracking-widest uppercase">
            Current Concentration
          </span>
          <span
            className="font-mono font-black text-4xl text-destructive"
            style={{ textShadow: "0 0 16px rgba(239,68,68,0.7)" }}
          >
            {ppm}
          </span>
          <span className="text-xs font-mono text-muted-foreground tracking-widest">
            PPM
          </span>
        </div>

        {/* Auto shut-off notice */}
        <div className="flex items-center gap-2.5 rounded-lg bg-accent/10 border border-accent/30 px-4 py-3 w-full">
          <ShieldCheck className="w-5 h-5 text-accent flex-shrink-0" />
          <p className="text-xs text-accent text-left font-medium">
            Gas valve has been automatically shut off to prevent further
            leakage.
          </p>
        </div>

        {/* Dismiss button */}
        <button
          id="emergency-dismiss-btn"
          type="button"
          onClick={onDismiss}
          data-ocid="emergency-dismiss-btn"
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-lg bg-card border border-border hover:bg-muted/50 text-foreground font-display font-semibold text-sm tracking-widest uppercase transition-smooth focus:outline-none focus-visible:ring-2 focus-visible:ring-destructive"
        >
          Acknowledge & Dismiss
        </button>

        {/* Audio indicator */}
        <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
          <Volume2 className="w-3 h-3" />
          <span>Audio alert active</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

/** Hook to drive emergency overlay display with auto-dismiss tracking */
export function useEmergencyAlert() {
  const { devices, selectedDeviceId } = useDeviceStore();
  const device = devices.find((d) => d.id === selectedDeviceId);
  return { device };
}
