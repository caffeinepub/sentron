import { useDeviceStore } from "@/store/devices";
import type { Device } from "@/types";
import { useCallback, useEffect, useRef } from "react";

/** Simulates live IoT readings — updates ppm and device status every `interval` ms */
export function useDevicePolling(interval = 5000) {
  const { devices, setDevices } = useDeviceStore();
  const devicesRef = useRef(devices);
  devicesRef.current = devices;

  const tick = useCallback(() => {
    const updated = devicesRef.current.map((device): Device => {
      if (!device.isOnline) return device;

      // Simulate small ppm drift
      const delta = (Math.random() - 0.48) * 25;
      const ppm = Math.max(0, Math.min(1000, device.ppmLevel + delta));

      const status =
        ppm > 500 ? "leak_detected" : ppm > 200 ? "warning" : "safe";

      // If leak detected and valve is open, auto-close it
      const valveStatus =
        status === "leak_detected" && device.valveStatus === "open"
          ? "closed"
          : device.valveStatus;

      return {
        ...device,
        ppmLevel: Math.round(ppm),
        status,
        valveStatus,
        lastSeen: Date.now(),
      };
    });
    setDevices(updated);
  }, [setDevices]);

  useEffect(() => {
    const id = setInterval(tick, interval);
    return () => clearInterval(id);
  }, [tick, interval]);
}

/** Generic polling hook — re-runs callback every `interval` ms */
export function usePolling(
  callback: () => void,
  interval: number,
  enabled = true,
) {
  const cbRef = useRef(callback);
  cbRef.current = callback;

  useEffect(() => {
    if (!enabled) return;
    const id = setInterval(() => cbRef.current(), interval);
    return () => clearInterval(id);
  }, [interval, enabled]);
}
