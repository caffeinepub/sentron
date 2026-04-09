import IotLib "../lib/iot";
import DeviceLib "../lib/devices";
import DeviceTypes "../types/devices";
import AlertTypes "../types/alerts";
import List "mo:core/List";
import Time "mo:core/Time";

// nextAlertId is passed as a single-element List<Nat> so it can be mutated by reference
mixin (
  devices : List.List<DeviceTypes.Device>,
  alerts : List.List<AlertTypes.Alert>,
  nextAlertIdRef : List.List<Nat>,
) {

  /// Heartbeat: simulate one gas reading per device, auto-trigger alerts.
  /// Frontend calls this every 2–3 seconds for real-time simulation.
  public shared func iotTick() : async Nat /* number of new alerts created */ {
    let prevId = nextAlertIdRef.at(0);
    let newId = IotLib.tick(devices, alerts, prevId, Time.now());
    nextAlertIdRef.put(0, newId);
    newId - prevId; // return count of new alerts
  };

  /// Process a simulated reading for a specific device and return the ppm value.
  public shared query func processIotReading(deviceId : DeviceTypes.DeviceId) : async Nat {
    DeviceLib.simulateReading(deviceId);
  };
};
