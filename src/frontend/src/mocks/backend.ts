import type { backendInterface } from "../backend";
import {
  AlertStatus,
  DeleteResult,
  DeviceStatus,
  ValveState,
} from "../backend";

const sampleUser = {
  id: { toText: () => "user-1" } as any,
  email: "user@sentron.io",
  createdAt: BigInt(Date.now() * 1_000_000),
};

const sampleDevice = {
  id: "device-001",
  name: "Kitchen Sensor",
  location: "Kitchen",
  status: DeviceStatus.online,
  batteryLevel: BigInt(85),
  owner: sampleUser.id,
  createdAt: BigInt((Date.now() - 86400000) * 1_000_000),
  valveState: ValveState.open,
  latestPpm: BigInt(42),
  pairingCode: "ABC123",
  lastSeen: BigInt(Date.now() * 1_000_000),
};

const sampleDevice2 = {
  id: "device-002",
  name: "Garage Sensor",
  location: "Garage",
  status: DeviceStatus.offline,
  batteryLevel: BigInt(30),
  owner: sampleUser.id,
  createdAt: BigInt((Date.now() - 172800000) * 1_000_000),
  valveState: ValveState.open,
  latestPpm: BigInt(15),
  pairingCode: "DEF456",
  lastSeen: BigInt((Date.now() - 3600000) * 1_000_000),
};

const sampleAlert = {
  id: BigInt(1),
  deviceId: "device-001",
  ppm: BigInt(520),
  status: AlertStatus.resolved,
  timestamp: BigInt((Date.now() - 7200000) * 1_000_000),
};

const sampleAlert2 = {
  id: BigInt(2),
  deviceId: "device-001",
  ppm: BigInt(310),
  status: AlertStatus.active,
  timestamp: BigInt((Date.now() - 1800000) * 1_000_000),
};

export const mockBackend: backendInterface = {
  login: async (_email, _password) => ({
    __kind__: "ok",
    ok: sampleUser,
  }),

  register: async (_email, _password) => ({
    __kind__: "ok",
    ok: sampleUser,
  }),

  getProfile: async () => sampleUser,

  updateProfile: async (_newPassword) => true,

  requestPasswordReset: async (_email) => ({
    __kind__: "ok",
    ok: "reset-token-abc123",
  }),

  listDevices: async () => [sampleDevice, sampleDevice2],

  getDevice: async (_id) => ({
    __kind__: "ok",
    ok: sampleDevice,
  }),

  addDevice: async (_payload) => ({
    __kind__: "ok",
    ok: sampleDevice,
  }),

  updateDevice: async (_payload) => ({
    __kind__: "ok",
    ok: sampleDevice,
  }),

  removeDevice: async (_id) => DeleteResult.ok,

  toggleValve: async (_id, _state) => ({
    __kind__: "ok",
    ok: sampleDevice,
  }),

  listAlerts: async (_deviceFilter, _page) => ({
    total: BigInt(2),
    page: BigInt(0),
    pageSize: BigInt(20),
    alerts: [sampleAlert2, sampleAlert],
  }),

  getAlert: async (_id) => sampleAlert2,

  createAlert: async (_deviceId, _ppm) => sampleAlert2,

  acknowledgeAlert: async (_id) => ({ __kind__: "ok", ok: null } as any),

  clearAlerts: async () => undefined,

  iotTick: async () => BigInt(0),

  processIotReading: async (_deviceId) => BigInt(42),

  updateDeviceReading: async (_id, _ppm) => undefined,
};
