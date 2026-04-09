import Types "../types/alerts";
import List "mo:core/List";
import Iter "mo:core/Iter";

module {
  public type Alert = Types.Alert;

  public func createAlert(
    alerts : List.List<Alert>,
    nextId : Nat,
    deviceId : Types.DeviceId,
    ppm : Nat,
    now : Int,
  ) : (Alert, Nat) {
    let alert : Alert = {
      id = nextId;
      deviceId = deviceId;
      ppm = ppm;
      timestamp = now;
      var status = #active;
    };
    alerts.add(alert);
    (alert, nextId + 1);
  };

  public func listAlerts(
    alerts : List.List<Alert>,
    deviceFilter : ?Types.DeviceId,
    page : Nat,
    pageSize : Nat,
  ) : Types.AlertsPage {
    let filtered = switch (deviceFilter) {
      case null { alerts };
      case (?devId) {
        alerts.filter(func(a : Alert) : Bool { a.deviceId == devId });
      };
    };
    let total = filtered.size();
    let pageIter = filtered.values().drop(page * pageSize).take(pageSize);
    let pageAlerts = pageIter.map(func(a : Alert) : Types.AlertView { toView(a) }).toArray();
    {
      alerts = pageAlerts;
      total = total;
      page = page;
      pageSize = pageSize;
    };
  };

  public func dismissAlert(
    alerts : List.List<Alert>,
    id : Types.AlertId,
  ) : Types.DismissResult {
    let found = alerts.find(func(a : Alert) : Bool { a.id == id });
    switch (found) {
      case null { #notFound };
      case (?alert) {
        alert.status := #resolved;
        #ok;
      };
    };
  };

  public func clearAlerts(alerts : List.List<Alert>) : () {
    alerts.clear();
  };

  public func toView(alert : Alert) : Types.AlertView {
    {
      id = alert.id;
      deviceId = alert.deviceId;
      ppm = alert.ppm;
      timestamp = alert.timestamp;
      status = alert.status;
    };
  };
};
