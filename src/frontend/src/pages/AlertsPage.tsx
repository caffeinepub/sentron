import {
  type AlertFilter,
  AlertFilters,
} from "@/components/alerts/AlertFilters";
import { AlertListItem } from "@/components/alerts/AlertListItem";
import { ClearHistoryDialog } from "@/components/alerts/ClearHistoryDialog";
import { EmptyAlertsState } from "@/components/alerts/EmptyAlertsState";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useDeviceStore } from "@/store/devices";
import type { Alert } from "@/types";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";

const ITEMS_PER_PAGE = 10;

export default function AlertsPage() {
  const { alerts, devices, setAlerts, acknowledgeAlert } = useDeviceStore();
  const [statusFilter, setStatusFilter] = useState<AlertFilter>("all");
  const [deviceFilter, setDeviceFilter] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  // Derived counts
  const activeCount = useMemo(
    () => alerts.filter((a) => !a.acknowledged).length,
    [alerts],
  );
  const resolvedCount = useMemo(
    () => alerts.filter((a) => a.acknowledged).length,
    [alerts],
  );

  // Filtered list
  const filtered = useMemo(() => {
    return alerts
      .filter((a) => {
        if (statusFilter === "active") return !a.acknowledged;
        if (statusFilter === "resolved") return a.acknowledged;
        return true;
      })
      .filter((a) => (deviceFilter ? a.deviceId === deviceFilter : true))
      .sort((a, b) => b.timestamp - a.timestamp);
  }, [alerts, statusFilter, deviceFilter]);

  // Paginated
  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = filtered.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE,
  );

  const handleDismiss = (id: string) => {
    acknowledgeAlert(id);
  };

  const handleClearHistory = () => {
    const remaining = alerts.filter((a) => !a.acknowledged);
    setAlerts(remaining);
  };

  const handleFilterChange = (f: AlertFilter) => {
    setStatusFilter(f);
    setPage(1);
  };

  const handleDeviceChange = (id: string | null) => {
    setDeviceFilter(id);
    setPage(1);
  };

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-3xl mx-auto">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex items-center justify-between gap-3 flex-wrap"
      >
        <div>
          <h1 className="font-display font-bold text-xl text-foreground tracking-tight">
            Notification History
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Gas leak events and system alerts
          </p>
        </div>
        <div className="flex items-center gap-2">
          {activeCount > 0 && (
            <Badge className="bg-destructive/20 text-destructive border-destructive/30 border text-xs px-2">
              {activeCount} Active
            </Badge>
          )}
          <ClearHistoryDialog
            onConfirm={handleClearHistory}
            disabled={resolvedCount === 0}
          />
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.08 }}
        className="bg-card border border-border rounded-lg p-4"
      >
        <AlertFilters
          devices={devices}
          activeFilter={statusFilter}
          selectedDeviceId={deviceFilter}
          onFilterChange={handleFilterChange}
          onDeviceChange={handleDeviceChange}
          totalCount={alerts.length}
          activeCount={activeCount}
          resolvedCount={resolvedCount}
        />
      </motion.div>

      {/* Alert List */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.16 }}
        className="space-y-2"
        data-ocid="alert-list"
      >
        {paginated.length === 0 ? (
          <div className="bg-card border border-border rounded-lg">
            <EmptyAlertsState
              filtered={filtered.length === 0 && alerts.length > 0}
            />
          </div>
        ) : (
          <AnimatePresence initial={false}>
            {paginated.map((alert: Alert, idx: number) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12, height: 0 }}
                transition={{ duration: 0.2, delay: idx * 0.04 }}
                className="bg-card border border-border rounded-lg overflow-hidden"
              >
                <AlertListItem alert={alert} onDismiss={handleDismiss} />
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </motion.div>

      {/* Pagination */}
      {totalPages > 1 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-center justify-center gap-2"
          data-ocid="alert-pagination"
        >
          <button
            type="button"
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-3 py-1.5 rounded text-sm text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed bg-muted/40 hover:bg-muted/70 transition-smooth"
          >
            Previous
          </button>
          <span className="text-sm text-muted-foreground font-mono">
            {page} / {totalPages}
          </span>
          <button
            type="button"
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-3 py-1.5 rounded text-sm text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed bg-muted/40 hover:bg-muted/70 transition-smooth"
          >
            Next
          </button>
        </motion.div>
      )}
    </div>
  );
}

// ── Emergency Alert Overlay ────────────────────────────────────────────────────
// Exported separately — rendered conditionally from AppShell or Dashboard
export function EmergencyAlertOverlay({
  deviceName,
  ppmLevel,
  onDismiss,
}: {
  deviceName: string;
  ppmLevel: number;
  onDismiss: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-destructive/95 backdrop-blur-sm"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="emergency-heading"
      data-ocid="emergency-overlay"
    >
      {/* Pulsing ring */}
      <div className="relative flex items-center justify-center mb-8">
        <span className="absolute w-32 h-32 rounded-full bg-destructive-foreground/20 animate-ping" />
        <span className="absolute w-24 h-24 rounded-full bg-destructive-foreground/10 animate-ping [animation-delay:200ms]" />
        <div className="relative z-10 w-20 h-20 rounded-full border-4 border-destructive-foreground/80 flex items-center justify-center bg-destructive">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            className="w-10 h-10 text-destructive-foreground"
            aria-hidden="true"
          >
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        </div>
      </div>

      {/* Heading */}
      <h1
        id="emergency-heading"
        className="font-display font-black text-3xl md:text-5xl tracking-widest text-destructive-foreground text-center mb-2 uppercase"
      >
        GAS LEAK DETECTED
      </h1>
      <p className="text-destructive-foreground/80 text-base md:text-lg mb-6 tracking-wide">
        {deviceName}
      </p>

      {/* PPM level */}
      <div className="bg-destructive-foreground/10 border border-destructive-foreground/30 rounded-xl px-8 py-4 mb-4 text-center">
        <p className="text-destructive-foreground/70 text-sm tracking-widest uppercase mb-1">
          Gas Concentration
        </p>
        <p className="font-mono font-black text-5xl text-destructive-foreground">
          {ppmLevel}
          <span className="text-2xl ml-1 font-normal opacity-70">ppm</span>
        </p>
      </div>

      {/* Valve status */}
      <div className="flex items-center gap-2 bg-destructive-foreground/10 border border-destructive-foreground/20 rounded-lg px-5 py-2.5 mb-10">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="w-5 h-5 text-destructive-foreground/70"
          aria-hidden="true"
        >
          <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
          <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
          <line x1="6" y1="1" x2="6" y2="4" />
          <line x1="10" y1="1" x2="10" y2="4" />
          <line x1="14" y1="1" x2="14" y2="4" />
        </svg>
        <span className="text-sm text-destructive-foreground font-medium tracking-wide">
          Valve automatically shut off
        </span>
      </div>

      {/* Dismiss */}
      <button
        type="button"
        onClick={onDismiss}
        className="px-8 py-3 rounded-full bg-destructive-foreground text-destructive font-display font-bold text-sm tracking-wider hover:bg-destructive-foreground/90 transition-smooth shadow-lg"
        data-ocid="emergency-dismiss-btn"
      >
        Dismiss & Return to Dashboard
      </button>

      <p className="text-destructive-foreground/50 text-xs mt-4 tracking-wide">
        Press ESC to dismiss
      </p>
    </motion.div>
  );
}

// Loading skeleton (reused if needed)
export function AlertsPageSkeleton() {
  return (
    <div className="p-4 md:p-6 space-y-4 max-w-3xl mx-auto">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-20 w-full rounded-lg" />
      {Array.from({ length: 4 }).map((_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: skeleton items have no identity
        <Skeleton key={i} className="h-20 w-full rounded-lg" />
      ))}
    </div>
  );
}
