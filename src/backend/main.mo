import AuthTypes "types/auth";
import DeviceTypes "types/devices";
import AlertTypes "types/alerts";
import List "mo:core/List";

import AuthMixin "mixins/auth-api";
import DevicesMixin "mixins/devices-api";
import AlertsMixin "mixins/alerts-api";
import IotMixin "mixins/iot-api";

actor {
  // --- Stable state ---
  let users = List.empty<AuthTypes.User>();
  let devices = List.empty<DeviceTypes.Device>();
  let alerts = List.empty<AlertTypes.Alert>();
  // Counter stored in a single-element list so it can be mutated by reference across mixins
  let nextAlertIdRef : List.List<Nat> = List.singleton<Nat>(0);

  // --- Mixin composition ---
  include AuthMixin(users);
  include DevicesMixin(devices);
  include AlertsMixin(alerts, nextAlertIdRef);
  include IotMixin(devices, alerts, nextAlertIdRef);
};
