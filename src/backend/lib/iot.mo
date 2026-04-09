import DeviceTypes "../types/devices";
import AlertTypes "../types/alerts";
import DeviceLib "devices";
import AlertLib "alerts";
import List "mo:core/List";

module {
  /// Simulate one gas reading per device, auto-trigger alerts if ppm > 500.
  /// Returns the updated nextAlertId after all new alerts are created.
  public func tick(
    devices : List.List<DeviceTypes.Device>,
    alerts : List.List<AlertTypes.Alert>,
    nextAlertId : Nat,
    now : Int,
  ) : Nat /* updated nextAlertId */ {
    var currentAlertId = nextAlertId;
    devices.forEach(func(device : DeviceTypes.Device) {
      let ppm = DeviceLib.simulateReading(device.id);
      DeviceLib.updateSensorReading(devices, device.id, ppm, now);
      if (ppm > 500) {
        let (_, newId) = AlertLib.createAlert(alerts, currentAlertId, device.id, ppm, now);
        currentAlertId := newId;
      };
    });
    currentAlertId;
  };
};
