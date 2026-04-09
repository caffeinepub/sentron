import Common "common";

module {
  public type AlertId = Common.AlertId;
  public type DeviceId = Common.DeviceId;

  public type AlertStatus = { #active; #resolved };

  public type Alert = {
    id : AlertId;
    deviceId : DeviceId;
    ppm : Nat;
    timestamp : Common.Timestamp;
    var status : AlertStatus;
  };

  // Shared (immutable) view returned to callers
  public type AlertView = {
    id : AlertId;
    deviceId : DeviceId;
    ppm : Nat;
    timestamp : Common.Timestamp;
    status : AlertStatus;
  };

  public type AlertsPage = {
    alerts : [AlertView];
    total : Nat;
    page : Nat;
    pageSize : Nat;
  };

  public type AlertResult = {
    #ok : AlertView;
    #notFound;
    #unauthorized;
  };

  public type DismissResult = {
    #ok;
    #notFound;
    #unauthorized;
  };
};
