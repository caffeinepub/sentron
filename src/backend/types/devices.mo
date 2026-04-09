import Common "common";

module {
  public type DeviceId = Common.DeviceId;
  public type UserId = Common.UserId;

  public type ValveState = { #open_; #closed };
  public type DeviceStatus = { #online; #offline };

  public type Device = {
    id : DeviceId;
    owner : UserId;
    var name : Text;
    var location : Text;
    pairingCode : Text;
    var status : DeviceStatus;
    var batteryLevel : Nat; // 0–100
    var lastSeen : Common.Timestamp;
    var valveState : ValveState;
    var latestPpm : Nat; // 0–1000
    createdAt : Common.Timestamp;
  };

  // Shared (immutable) view returned to callers
  public type DeviceView = {
    id : DeviceId;
    owner : UserId;
    name : Text;
    location : Text;
    pairingCode : Text;
    status : DeviceStatus;
    batteryLevel : Nat;
    lastSeen : Common.Timestamp;
    valveState : ValveState;
    latestPpm : Nat;
    createdAt : Common.Timestamp;
  };

  public type AddDevicePayload = {
    name : Text;
    location : Text;
    pairingCode : Text;
  };

  public type UpdateDevicePayload = {
    id : DeviceId;
    name : Text;
    location : Text;
  };

  public type DeviceResult = {
    #ok : DeviceView;
    #notFound;
    #unauthorized;
    #invalidInput : Text;
  };

  public type DeleteResult = {
    #ok;
    #notFound;
    #unauthorized;
  };
};
