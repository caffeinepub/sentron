import Common "common";

module {
  public type UserId = Common.UserId;

  public type User = {
    id : UserId;
    email : Text;
    var passwordHash : Text;
    var resetToken : ?Text;
    createdAt : Common.Timestamp;
  };

  // Shared (immutable) view returned to callers
  public type UserView = {
    id : UserId;
    email : Text;
    createdAt : Common.Timestamp;
  };

  public type RegisterResult = {
    #ok : UserView;
    #emailTaken;
    #invalidInput : Text;
  };

  public type LoginResult = {
    #ok : UserView;
    #invalidCredentials;
  };

  public type ResetTokenResult = {
    #ok : Text; // the reset token
    #userNotFound;
  };
};
