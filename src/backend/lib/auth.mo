import Types "../types/auth";
import List "mo:core/List";
import Time "mo:core/Time";
import Char "mo:core/Char";
import Nat32 "mo:core/Nat32";
import Int "mo:core/Int";

module {
  public type User = Types.User;

  /// Simple deterministic hash using FNV-1a.
  public func hashPassword(password : Text) : Text {
    let salted = "sentron:" # password;
    var hash : Nat32 = 2166136261;
    for (c in salted.chars()) {
      hash ^= c.toNat32();
      hash *%= 16777619;
    };
    hash.toText();
  };

  public func verifyPassword(password : Text, hash : Text) : Bool {
    hashPassword(password) == hash;
  };

  public func register(
    users : List.List<User>,
    email : Text,
    password : Text,
    caller : Types.UserId,
    now : Int,
  ) : Types.RegisterResult {
    if (email.size() == 0 or password.size() < 6) {
      return #invalidInput("Email must be non-empty and password at least 6 characters");
    };
    let existing = users.find(func(u : User) : Bool { u.email == email });
    switch (existing) {
      case (?_) { return #emailTaken };
      case null {};
    };
    let user : User = {
      id = caller;
      email = email;
      var passwordHash = hashPassword(password);
      var resetToken = null;
      createdAt = now;
    };
    users.add(user);
    #ok(toView(user));
  };

  public func login(
    users : List.List<User>,
    email : Text,
    password : Text,
  ) : Types.LoginResult {
    let found = users.find(func(u : User) : Bool { u.email == email });
    switch (found) {
      case null { #invalidCredentials };
      case (?user) {
        if (verifyPassword(password, user.passwordHash)) {
          #ok(toView(user));
        } else {
          #invalidCredentials;
        };
      };
    };
  };

  public func generateResetToken(
    users : List.List<User>,
    email : Text,
  ) : Types.ResetTokenResult {
    let found = users.find(func(u : User) : Bool { u.email == email });
    switch (found) {
      case null { #userNotFound };
      case (?user) {
        let token = "reset-" # email # "-" # Time.now().toText();
        user.resetToken := ?token;
        #ok(token);
      };
    };
  };

  public func toView(user : User) : Types.UserView {
    { id = user.id; email = user.email; createdAt = user.createdAt };
  };
};
