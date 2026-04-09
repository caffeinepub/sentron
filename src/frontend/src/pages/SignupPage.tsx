import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSignupMutation } from "@/hooks/use-backend";
import { cn } from "@/lib/utils";
import { Link, useNavigate } from "@tanstack/react-router";
import { AlertCircle, CheckCircle2, Eye, EyeOff, Wifi } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

interface SignupForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const passwordStrength = (
  pw: string,
): { level: number; label: string; color: string } => {
  if (pw.length === 0) return { level: 0, label: "", color: "" };
  if (pw.length < 6)
    return { level: 1, label: "Too short", color: "bg-destructive" };
  if (pw.length < 10)
    return { level: 2, label: "Fair", color: "bg-yellow-400" };
  if (/[^a-zA-Z0-9]/.test(pw))
    return { level: 4, label: "Strong", color: "bg-accent" };
  return { level: 3, label: "Good", color: "bg-primary" };
};

export default function SignupPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const { mutate: signup, isPending, error } = useSignupMutation();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SignupForm>();

  const password = watch("password", "");
  const strength = passwordStrength(password);

  const onSubmit = (data: SignupForm) => {
    signup(
      { email: data.email, password: data.password, name: data.name },
      { onSuccess: () => navigate({ to: "/dashboard" }) },
    );
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(var(--primary)/0.07)_0%,transparent_65%)] pointer-events-none" />

      <div className="w-full max-w-sm relative">
        {/* Brand */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center mb-4 shadow-elevated">
            <Wifi className="w-7 h-7 text-primary" />
          </div>
          <h1 className="font-display font-bold text-2xl text-foreground tracking-wide">
            SENTRON
          </h1>
          <p className="text-sm text-muted-foreground font-body mt-1">
            Smart LPG Gas Safety System
          </p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6 shadow-elevated">
          <h2 className="font-display font-semibold text-lg text-foreground mb-1">
            Create Account
          </h2>
          <p className="text-xs text-muted-foreground mb-5">
            Set up your safety monitoring account
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
            noValidate
          >
            {/* Name */}
            <div className="space-y-1.5">
              <Label
                htmlFor="name"
                className="text-xs font-medium text-foreground"
              >
                Full Name
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Alex Morgan"
                autoComplete="name"
                className={cn(
                  "bg-background border-input text-sm",
                  errors.name && "border-destructive",
                )}
                data-ocid="input-name"
                {...register("name", { required: "Name is required" })}
              />
              {errors.name && (
                <p className="text-xs text-destructive flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <Label
                htmlFor="email"
                className="text-xs font-medium text-foreground"
              >
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                className={cn(
                  "bg-background border-input text-sm",
                  errors.email && "border-destructive",
                )}
                data-ocid="input-email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /\S+@\S+\.\S+/,
                    message: "Invalid email address",
                  },
                })}
              />
              {errors.email && (
                <p className="text-xs text-destructive flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <Label
                htmlFor="password"
                className="text-xs font-medium text-foreground"
              >
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  autoComplete="new-password"
                  className={cn(
                    "bg-background border-input text-sm pr-10",
                    errors.password && "border-destructive",
                  )}
                  data-ocid="input-password"
                  {...register("password", {
                    required: "Password is required",
                    minLength: { value: 6, message: "Minimum 6 characters" },
                  })}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {/* Strength bar */}
              {password.length > 0 && (
                <div className="space-y-1">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className={cn(
                          "flex-1 h-1 rounded-full transition-smooth",
                          i <= strength.level ? strength.color : "bg-muted",
                        )}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {strength.label}
                  </p>
                </div>
              )}
              {errors.password && (
                <p className="text-xs text-destructive flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.password.message}
                </p>
              )}
            </div>

            {/* Confirm password */}
            <div className="space-y-1.5">
              <Label
                htmlFor="confirmPassword"
                className="text-xs font-medium text-foreground"
              >
                Confirm Password
              </Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  autoComplete="new-password"
                  className={cn(
                    "bg-background border-input text-sm pr-10",
                    errors.confirmPassword && "border-destructive",
                  )}
                  data-ocid="input-confirm-password"
                  {...register("confirmPassword", {
                    required: "Please confirm your password",
                    validate: (val) =>
                      val === password || "Passwords do not match",
                  })}
                />
                {!errors.confirmPassword &&
                  watch("confirmPassword")?.length > 0 && (
                    <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                  )}
              </div>
              {errors.confirmPassword && (
                <p className="text-xs text-destructive flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />{" "}
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {error && (
              <div className="status-alert rounded-md px-3 py-2 text-xs flex items-center gap-2">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                {error.message || "Sign-up failed. Please try again."}
              </div>
            )}

            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold tracking-wide transition-smooth"
              disabled={isPending}
              data-ocid="btn-signup-submit"
            >
              {isPending ? "Creating account…" : "Create Account"}
            </Button>
          </form>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-4">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-primary hover:text-primary/80 font-medium transition-smooth"
            data-ocid="link-to-login"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
