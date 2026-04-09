import { useDevicePolling } from "@/hooks/use-polling";
import { cn } from "@/lib/utils";
import { EmergencyAlertOverlay } from "@/pages/AlertsPage";
import { useDeviceStore } from "@/store/devices";
import { Outlet, useLocation } from "@tanstack/react-router";
import { AnimatePresence } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";

export function AppShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [emergencyDismissed, setEmergencyDismissed] = useState(false);
  const { pathname } = useLocation();
  const prevPathname = useRef(pathname);
  const { devices } = useDeviceStore();

  // Start live device simulation
  useDevicePolling(5000);

  // Detect active leak
  const leakingDevice = devices.find((d) => d.status === "leak_detected");
  const showEmergency = !!leakingDevice && !emergencyDismissed;

  // Reset dismissed state when leak clears
  const prevLeakId = useRef<string | undefined>(undefined);
  if (leakingDevice?.id !== prevLeakId.current) {
    prevLeakId.current = leakingDevice?.id;
    if (!leakingDevice) setEmergencyDismissed(false);
  }

  // Close mobile sidebar on navigation — compare with ref to detect change
  if (prevPathname.current !== pathname) {
    prevPathname.current = pathname;
    setSidebarOpen(false);
  }

  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSidebarOpen(false);
        if (showEmergency) setEmergencyDismissed(true);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [showEmergency]);

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Emergency overlay */}
      <AnimatePresence>
        {showEmergency && leakingDevice && (
          <EmergencyAlertOverlay
            deviceName={leakingDevice.name}
            ppmLevel={leakingDevice.ppmLevel}
            onDismiss={() => setEmergencyDismissed(true)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar — desktop always visible */}
      <div className="hidden md:flex w-60 flex-shrink-0">
        <div className="w-full">
          <Sidebar />
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && setSidebarOpen(false)}
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
        </div>
      )}
      <dialog
        open={sidebarOpen}
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-60 m-0 p-0 border-0 bg-transparent md:hidden transition-transform duration-300 ease-in-out max-h-none h-full",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
        aria-label="Navigation"
      >
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </dialog>

      {/* Main area */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        <main
          className="flex-1 overflow-y-auto bg-background"
          id="main-content"
          data-ocid="main-content"
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
