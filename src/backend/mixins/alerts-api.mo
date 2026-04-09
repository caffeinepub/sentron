import AlertLib "../lib/alerts";
import Types "../types/alerts";
import List "mo:core/List";
import Time "mo:core/Time";

// nextAlertId is passed as a single-element List<Nat> so it can be mutated by reference
mixin (alerts : List.List<Types.Alert>, nextAlertIdRef : List.List<Nat>) {

  /// List alerts, optionally filtered by device, paginated 20 per page.
  public shared query func listAlerts(deviceFilter : ?Types.DeviceId, page : Nat) : async Types.AlertsPage {
    AlertLib.listAlerts(alerts, deviceFilter, page, 20);
  };

  /// Get a single alert by ID.
  public shared query func getAlert(id : Types.AlertId) : async ?Types.AlertView {
    let found = alerts.find(func(a : Types.Alert) : Bool { a.id == id });
    switch (found) {
      case null { null };
      case (?alert) { ?AlertLib.toView(alert) };
    };
  };

  /// Resolve/dismiss a single alert by ID.
  public shared func acknowledgeAlert(id : Types.AlertId) : async Types.DismissResult {
    AlertLib.dismissAlert(alerts, id);
  };

  /// Permanently delete all alert history.
  public shared func clearAlerts() : async () {
    AlertLib.clearAlerts(alerts);
  };

  /// Manually create an alert (for testing / direct IoT push).
  public shared func createAlert(deviceId : Types.DeviceId, ppm : Nat) : async Types.AlertView {
    let currentId = nextAlertIdRef.at(0);
    let (alert, newId) = AlertLib.createAlert(alerts, currentId, deviceId, ppm, Time.now());
    nextAlertIdRef.put(0, newId);
    AlertLib.toView(alert);
  };
};
