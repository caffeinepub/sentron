import DeviceLib "../lib/devices";
import Types "../types/devices";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (devices : List.List<Types.Device>) {

  /// Add a new device for the caller.
  public shared ({ caller }) func addDevice(payload : Types.AddDevicePayload) : async Types.DeviceResult {
    DeviceLib.addDevice(devices, payload, caller, Time.now());
  };

  /// List all devices owned by the caller.
  public shared query ({ caller }) func listDevices() : async [Types.DeviceView] {
    DeviceLib.listDevices(devices, caller);
  };

  /// Get a single device by ID (caller must be owner).
  public shared query ({ caller }) func getDevice(id : Types.DeviceId) : async Types.DeviceResult {
    DeviceLib.getDevice(devices, id, caller);
  };

  /// Edit device name and location.
  public shared ({ caller }) func updateDevice(payload : Types.UpdateDevicePayload) : async Types.DeviceResult {
    DeviceLib.updateDevice(devices, payload, caller);
  };

  /// Delete a device (caller must be owner).
  public shared ({ caller }) func removeDevice(id : Types.DeviceId) : async Types.DeleteResult {
    DeviceLib.deleteDevice(devices, id, caller);
  };

  /// Remotely open or close the gas valve for a device.
  public shared ({ caller }) func toggleValve(id : Types.DeviceId, state : Types.ValveState) : async Types.DeviceResult {
    DeviceLib.setValveState(devices, id, state, caller);
  };

  /// Update a device reading directly (for IoT device push).
  public shared ({ caller }) func updateDeviceReading(id : Types.DeviceId, ppm : Nat) : async () {
    DeviceLib.updateSensorReading(devices, id, ppm, Time.now());
  };
};
