import { DeviceSelector } from "@/components/dashboard/DeviceSelector";
import { DeviceStatusCard } from "@/components/dashboard/DeviceStatusCard";
import { EmergencyAlertOverlay } from "@/components/dashboard/EmergencyAlertOverlay";
import { ValveControlButton } from "@/components/dashboard/ValveControlButton";
import { useDevicePolling } from "@/hooks/use-polling";
import { useDeviceStore } from "@/store/devices";
import { Bell, ChevronDown, ChevronRight, Settings } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

export default function DashboardPage() {
  // Poll every 2 seconds for live readings
  useDevicePolling(2000);

  const { devices, selectedDeviceId, alerts } = useDeviceStore();
  const device = devices.find((d) => d.id === selectedDeviceId) ?? devices[0];

  const [emergencyDismissed, setEmergencyDismissed] = useState(false);
  const [leakLogExpanded, setLeakLogExpanded] = useState(false);
  const prevStatusRef = useRef(device?.status);
  const prevDeviceIdRef = useRef(selectedDeviceId);

  // Show toast + emergency overlay on leak detection
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional — only watch status changes
  useEffect(() => {
    if (!device) return;
    const prevStatus = prevStatusRef.current;
    const prevId = prevDeviceIdRef.current;
    const deviceChanged = prevId !== selectedDeviceId;

    if (deviceChanged) {
      // Reset dismissed state when switching devices
      setEmergencyDismissed(false);
      prevStatusRef.current = device.status;
      prevDeviceIdRef.current = selectedDeviceId;
      return;
    }

    if (device.status === "leak_detected" && prevStatus !== "leak_detected") {
      setEmergencyDismissed(false);
      toast.error(
        `🚨 Gas leak detected on ${device.name} — ${device.ppmLevel} ppm!`,
        {
          duration: 6000,
          id: `leak-${device.id}`,
        },
      );
    }

    prevStatusRef.current = device.status;
    prevDeviceIdRef.current = selectedDeviceId;
  }, [device?.status, selectedDeviceId]);

  const showEmergency =
    device?.status === "leak_detected" && !emergencyDismissed;

  const recentAlerts = alerts
    .filter((a) => !a.acknowledged)
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, 3);

  if (!device) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[60vh]">
        <p className="text-muted-foreground text-sm font-mono">
          No devices found.
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Emergency overlay */}
      <AnimatePresence>
        {showEmergency && (
          <EmergencyAlertOverlay
            ppm={device.ppmLevel}
            deviceName={device.name}
            onDismiss={() => setEmergencyDismissed(true)}
          />
        )}
      </AnimatePresence>

      <div
        className="flex flex-col gap-4 p-4 max-w-2xl mx-auto w-full"
        data-ocid="dashboard-page"
      >
        {/* Page header */}
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-mono text-muted-foreground tracking-[0.18em] uppercase">
              Sentron Gas Safe
            </p>
            <h1 className="font-display font-bold text-lg text-foreground tracking-wider uppercase">
              Dashboard
            </h1>
          </div>
          {recentAlerts.length > 0 && (
            <div className="relative">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold flex items-center justify-center">
                {recentAlerts.length}
              </span>
            </div>
          )}
        </div>

        {/* Device selector */}
        <DeviceSelector />

        {/* Primary status card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <DeviceStatusCard device={device} />
        </motion.div>

        {/* Historical leak log */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="rounded-xl border border-border bg-card overflow-hidden"
          data-ocid="historical-leak-log"
        >
          <button
            type="button"
            className="w-full flex items-center justify-between px-5 py-4 hover:bg-muted/30 transition-smooth"
            data-ocid="leak-log-toggle"
            onClick={() => setLeakLogExpanded((prev) => !prev)}
          >
            <span className="font-display font-semibold text-sm tracking-widest uppercase text-foreground">
              Historical Leak Log
            </span>
            {leakLogExpanded ? (
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            ) : (
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            )}
          </button>

          {leakLogExpanded && recentAlerts.length > 0 && (
            <div className="border-t border-border">
              {recentAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-start gap-3 px-5 py-3 border-b border-border last:border-0"
                >
                  <div
                    className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                      alert.severity === "critical"
                        ? "bg-destructive"
                        : alert.severity === "warning"
                          ? "bg-warning"
                          : "bg-muted-foreground"
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-foreground truncate">
                      {alert.message}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {new Date(alert.timestamp).toLocaleString()} ·{" "}
                      {alert.deviceName}
                    </p>
                  </div>
                  {alert.ppmLevel !== undefined && (
                    <span className="font-mono text-xs text-muted-foreground flex-shrink-0">
                      {alert.ppmLevel} ppm
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Valve control */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.15 }}
        >
          <ValveControlButton device={device} />
        </motion.div>

        {/* System settings row */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="rounded-xl border border-border bg-card overflow-hidden"
          data-ocid="system-settings-row"
        >
          <button
            type="button"
            className="w-full flex items-center justify-between px-5 py-4 hover:bg-muted/30 transition-smooth"
            data-ocid="system-settings-btn"
          >
            <div className="flex items-center gap-2.5">
              <Settings className="w-4 h-4 text-muted-foreground" />
              <span className="font-display font-semibold text-sm tracking-widest uppercase text-foreground">
                System Settings
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
        </motion.div>
      </div>
    </>
  );
}
