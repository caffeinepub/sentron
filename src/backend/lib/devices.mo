import Types "../types/devices";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Char "mo:core/Char";
import Nat32 "mo:core/Nat32";
import Int "mo:core/Int";

module {
  public type Device = Types.Device;

  public func addDevice(
    devices : List.List<Device>,
    payload : Types.AddDevicePayload,
    caller : Types.UserId,
    now : Int,
  ) : Types.DeviceResult {
    if (payload.name.size() == 0) {
      return #invalidInput("Device name must be non-empty");
    };
    let id = caller.toText() # "-" # payload.pairingCode # "-" # now.toText();
    let device : Device = {
      id = id;
      owner = caller;
      var name = payload.name;
      var location = payload.location;
      pairingCode = payload.pairingCode;
      var status = #offline;
      var batteryLevel = 100;
      var lastSeen = now;
      var valveState = #open_;
      var latestPpm = 0;
      createdAt = now;
    };
    devices.add(device);
    #ok(toView(device));
  };

  public func listDevices(
    devices : List.List<Device>,
    caller : Types.UserId,
  ) : [Types.DeviceView] {
    let owned = devices.filter(func(d : Device) : Bool {
      Principal.equal(d.owner, caller)
    });
    owned.map<Device, Types.DeviceView>(func(d : Device) : Types.DeviceView { toView(d) }).toArray();

  };

  public func getDevice(
    devices : List.List<Device>,
    id : Types.DeviceId,
    caller : Types.UserId,
  ) : Types.DeviceResult {
    let found = devices.find(func(d : Device) : Bool { d.id == id });
    switch (found) {
      case null { #notFound };
      case (?device) {
        if (not Principal.equal(device.owner, caller)) {
          #unauthorized;
        } else {
          #ok(toView(device));
        };
      };
    };
  };

  public func updateDevice(
    devices : List.List<Device>,
    payload : Types.UpdateDevicePayload,
    caller : Types.UserId,
  ) : Types.DeviceResult {
    let found = devices.find(func(d : Device) : Bool { d.id == payload.id });
    switch (found) {
      case null { #notFound };
      case (?device) {
        if (not Principal.equal(device.owner, caller)) {
          return #unauthorized;
        };
        device.name := payload.name;
        device.location := payload.location;
        #ok(toView(device));
      };
    };
  };

  public func deleteDevice(
    devices : List.List<Device>,
    id : Types.DeviceId,
    caller : Types.UserId,
  ) : Types.DeleteResult {
    let found = devices.find(func(d : Device) : Bool { d.id == id });
    switch (found) {
      case null { #notFound };
      case (?device) {
        if (not Principal.equal(device.owner, caller)) {
          return #unauthorized;
        };
        let remaining = devices.filter(func(d : Device) : Bool { d.id != id });
        devices.clear();
        devices.append(remaining);
        #ok;
      };
    };
  };

  public func setValveState(
    devices : List.List<Device>,
    id : Types.DeviceId,
    state : Types.ValveState,
    caller : Types.UserId,
  ) : Types.DeviceResult {
    let found = devices.find(func(d : Device) : Bool { d.id == id });
    switch (found) {
      case null { #notFound };
      case (?device) {
        if (not Principal.equal(device.owner, caller)) {
          return #unauthorized;
        };
        device.valveState := state;
        #ok(toView(device));
      };
    };
  };

  public func updateSensorReading(
    devices : List.List<Device>,
    id : Types.DeviceId,
    ppm : Nat,
    now : Int,
  ) : () {
    let found = devices.find(func(d : Device) : Bool { d.id == id });
    switch (found) {
      case null {};
      case (?device) {
        device.latestPpm := ppm;
        device.lastSeen := now;
        device.status := #online;
        if (ppm > 500) {
          device.valveState := #closed;
        };
      };
    };
  };

  /// Simulate a gas reading 0–1000 ppm using FNV-like hash of the device ID.
  public func simulateReading(deviceId : Types.DeviceId) : Nat {
    var seed : Nat32 = 2166136261;
    for (c in deviceId.chars()) {
      seed ^= c.toNat32();
      seed *%= 16777619;
    };
    // Mix in time to vary across calls
    let t = Int.abs(Time.now());
    let tMix = Nat32.fromNat(t % 65536);
    seed ^= tMix;
    seed *%= 16777619;
    (seed % 1001).toNat();
  };

  public func toView(device : Device) : Types.DeviceView {
    {
      id = device.id;
      owner = device.owner;
      name = device.name;
      location = device.location;
      pairingCode = device.pairingCode;
      status = device.status;
      batteryLevel = device.batteryLevel;
      lastSeen = device.lastSeen;
      valveState = device.valveState;
      latestPpm = device.latestPpm;
      createdAt = device.createdAt;
    };
  };
};
