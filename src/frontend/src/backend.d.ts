import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type DeviceId = string;
export interface AlertView {
    id: AlertId;
    ppm: bigint;
    status: AlertStatus;
    deviceId: DeviceId;
    timestamp: Timestamp;
}
export type Timestamp = bigint;
export type ResetTokenResult = {
    __kind__: "ok";
    ok: string;
} | {
    __kind__: "userNotFound";
    userNotFound: null;
};
export type DeviceResult = {
    __kind__: "ok";
    ok: DeviceView;
} | {
    __kind__: "invalidInput";
    invalidInput: string;
} | {
    __kind__: "notFound";
    notFound: null;
} | {
    __kind__: "unauthorized";
    unauthorized: null;
};
export interface UserView {
    id: UserId;
    createdAt: Timestamp;
    email: string;
}
export interface DeviceView {
    id: DeviceId;
    status: DeviceStatus;
    batteryLevel: bigint;
    owner: UserId;
    name: string;
    createdAt: Timestamp;
    valveState: ValveState;
    latestPpm: bigint;
    pairingCode: string;
    lastSeen: Timestamp;
    location: string;
}
export type AlertId = bigint;
export type UserId = Principal;
export type RegisterResult = {
    __kind__: "ok";
    ok: UserView;
} | {
    __kind__: "emailTaken";
    emailTaken: null;
} | {
    __kind__: "invalidInput";
    invalidInput: string;
};
export interface AlertsPage {
    total: bigint;
    alerts: Array<AlertView>;
    page: bigint;
    pageSize: bigint;
}
export interface UpdateDevicePayload {
    id: DeviceId;
    name: string;
    location: string;
}
export interface AddDevicePayload {
    name: string;
    pairingCode: string;
    location: string;
}
export type LoginResult = {
    __kind__: "ok";
    ok: UserView;
} | {
    __kind__: "invalidCredentials";
    invalidCredentials: null;
};
export enum AlertStatus {
    resolved = "resolved",
    active = "active"
}
export enum DeleteResult {
    ok = "ok",
    notFound = "notFound",
    unauthorized = "unauthorized"
}
export enum DeviceStatus {
    offline = "offline",
    online = "online"
}
export enum ValveState {
    closed = "closed",
    open = "open"
}
export interface backendInterface {
    acknowledgeAlert(id: AlertId): Promise<DismissResult>;
    addDevice(payload: AddDevicePayload): Promise<DeviceResult>;
    clearAlerts(): Promise<void>;
    createAlert(deviceId: DeviceId, ppm: bigint): Promise<AlertView>;
    getAlert(id: AlertId): Promise<AlertView | null>;
    getDevice(id: DeviceId): Promise<DeviceResult>;
    getProfile(): Promise<UserView | null>;
    iotTick(): Promise<bigint>;
    listAlerts(deviceFilter: DeviceId | null, page: bigint): Promise<AlertsPage>;
    listDevices(): Promise<Array<DeviceView>>;
    login(email: string, password: string): Promise<LoginResult>;
    processIotReading(deviceId: DeviceId): Promise<bigint>;
    register(email: string, password: string): Promise<RegisterResult>;
    removeDevice(id: DeviceId): Promise<DeleteResult>;
    requestPasswordReset(email: string): Promise<ResetTokenResult>;
    toggleValve(id: DeviceId, state: ValveState): Promise<DeviceResult>;
    updateDevice(payload: UpdateDevicePayload): Promise<DeviceResult>;
    updateDeviceReading(id: DeviceId, ppm: bigint): Promise<void>;
    updateProfile(newPassword: string): Promise<boolean>;
}
