import type { Alert, Device } from "@/types";
import { create } from "zustand";

interface DeviceStore {
  devices: Device[];
  alerts: Alert[];
  selectedDeviceId: string | null;
  setDevices: (devices: Device[]) => void;
  setAlerts: (alerts: Alert[]) => void;
  selectDevice: (id: string | null) => void;
  updateDevice: (id: string, patch: Partial<Device>) => void;
  acknowledgeAlert: (id: string) => void;
}

// Seed data — realistic demo devices
const seedDevices: Device[] = [
  {
    id: "dev-001",
    name: "Kitchen Sensor",
    location: "Kitchen",
    status: "safe",
    valveStatus: "open",
    ppmLevel: 12,
    batteryLevel: 87,
    signalStrength: 92,
    lastSeen: Date.now() - 5000,
    isOnline: true,
  },
  {
    id: "dev-002",
    name: "Garage Sensor",
    location: "Garage",
    status: "warning",
    valveStatus: "open",
    ppmLevel: 310,
    batteryLevel: 64,
    signalStrength: 78,
    lastSeen: Date.now() - 12000,
    lastAlert: Date.now() - 300000,
    isOnline: true,
  },
  {
    id: "dev-003",
    name: "Basement Sensor",
    location: "Basement",
    status: "offline",
    valveStatus: "closed",
    ppmLevel: 0,
    batteryLevel: 21,
    signalStrength: 0,
    lastSeen: Date.now() - 7200000,
    isOnline: false,
  },
];

const seedAlerts: Alert[] = [
  {
    id: "alert-001",
    deviceId: "dev-002",
    deviceName: "Garage Sensor",
    severity: "warning",
    message: "Gas concentration rising above normal threshold (310 ppm)",
    ppmLevel: 310,
    timestamp: Date.now() - 300000,
    acknowledged: false,
  },
  {
    id: "alert-002",
    deviceId: "dev-003",
    deviceName: "Basement Sensor",
    severity: "info",
    message: "Device went offline — check power and connection",
    timestamp: Date.now() - 7200000,
    acknowledged: true,
  },
  {
    id: "alert-003",
    deviceId: "dev-001",
    deviceName: "Kitchen Sensor",
    severity: "critical",
    message: "LPG leak detected — valve automatically shut off (850 ppm)",
    ppmLevel: 850,
    timestamp: Date.now() - 86400000,
    acknowledged: true,
  },
];

export const useDeviceStore = create<DeviceStore>((set) => ({
  devices: seedDevices,
  alerts: seedAlerts,
  selectedDeviceId: "dev-001",
  setDevices: (devices) => set({ devices }),
  setAlerts: (alerts) => set({ alerts }),
  selectDevice: (selectedDeviceId) => set({ selectedDeviceId }),
  updateDevice: (id, patch) =>
    set((state) => ({
      devices: state.devices.map((d) => (d.id === id ? { ...d, ...patch } : d)),
    })),
  acknowledgeAlert: (id) =>
    set((state) => ({
      alerts: state.alerts.map((a) =>
        a.id === id ? { ...a, acknowledged: true } : a,
      ),
    })),
}));
