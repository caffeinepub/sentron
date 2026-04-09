// ── Auth ──────────────────────────────────────────────────────────────────────
export interface AuthUser {
  id: string;
  email: string;
  name: string;
  createdAt: number;
}

export interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// ── Device ────────────────────────────────────────────────────────────────────
export type DeviceStatus = "safe" | "leak_detected" | "offline" | "warning";
export type ValveStatus = "open" | "closed";

export interface Device {
  id: string;
  name: string;
  location: string;
  status: DeviceStatus;
  valveStatus: ValveStatus;
  ppmLevel: number;
  batteryLevel: number;
  signalStrength: number;
  lastSeen: number;
  lastAlert?: number;
  isOnline: boolean;
}

export interface DeviceState {
  devices: Device[];
  selectedDeviceId: string | null;
}

// ── Alert ─────────────────────────────────────────────────────────────────────
export type AlertSeverity = "critical" | "warning" | "info";

export interface Alert {
  id: string;
  deviceId: string;
  deviceName: string;
  severity: AlertSeverity;
  message: string;
  ppmLevel?: number;
  timestamp: number;
  acknowledged: boolean;
}

// ── IoT Reading ───────────────────────────────────────────────────────────────
export interface IoTReading {
  deviceId: string;
  ppmLevel: number;
  timestamp: number;
  valveStatus: ValveStatus;
}

// ── Chart Data ────────────────────────────────────────────────────────────────
export interface ChartDataPoint {
  time: string;
  ppm: number;
  threshold: number;
}

// ── Navigation ────────────────────────────────────────────────────────────────
export interface NavItem {
  label: string;
  path: string;
  icon: string;
}
