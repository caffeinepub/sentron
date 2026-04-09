import AuthLib "../lib/auth";
import Types "../types/auth";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

mixin (users : List.List<Types.User>) {

  /// Register a new user with email + password.
  public shared ({ caller }) func register(email : Text, password : Text) : async Types.RegisterResult {
    AuthLib.register(users, email, password, caller, Time.now());
  };

  /// Login with email + password, returns user view on success.
  public shared func login(email : Text, password : Text) : async Types.LoginResult {
    AuthLib.login(users, email, password);
  };

  /// Generate a password reset token (no email sent; token returned directly).
  public shared func requestPasswordReset(email : Text) : async Types.ResetTokenResult {
    AuthLib.generateResetToken(users, email);
  };

  /// Get the current caller's profile.
  public shared query ({ caller }) func getProfile() : async ?Types.UserView {
    let found = users.find(func(u : Types.User) : Bool { Principal.equal(u.id, caller) });
    switch (found) {
      case null { null };
      case (?user) { ?AuthLib.toView(user) };
    };
  };

  /// Update the current caller's password.
  public shared ({ caller }) func updateProfile(newPassword : Text) : async Bool {
    let found = users.find(func(u : Types.User) : Bool { Principal.equal(u.id, caller) });
    switch (found) {
      case null { false };
      case (?user) {
        user.passwordHash := AuthLib.hashPassword(newPassword);
        true;
      };
    };
  };
};
