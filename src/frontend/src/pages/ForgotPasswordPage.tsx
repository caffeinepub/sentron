import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForgotPasswordMutation } from "@/hooks/use-backend";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { AlertCircle, ArrowLeft, CheckCircle2, Mail, Wifi } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

interface ForgotPasswordForm {
  email: string;
}

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");
  const { mutate: sendReset, isPending, error } = useForgotPasswordMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordForm>();

  const onSubmit = (data: ForgotPasswordForm) => {
    sendReset(data, {
      onSuccess: () => {
        setSubmittedEmail(data.email);
        setSubmitted(true);
      },
    });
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
          {!submitted ? (
            <>
              <h2 className="font-display font-semibold text-lg text-foreground mb-1">
                Reset Password
              </h2>
              <p className="text-xs text-muted-foreground mb-5">
                Enter your registered email and we'll send reset instructions
              </p>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-4"
                noValidate
              >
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
                    autoFocus
                    className={cn(
                      "bg-background border-input text-sm",
                      errors.email && "border-destructive",
                    )}
                    data-ocid="input-reset-email"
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

                {error && (
                  <div className="status-alert rounded-md px-3 py-2 text-xs flex items-center gap-2">
                    <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                    {error.message || "Failed to send reset email. Try again."}
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold tracking-wide transition-smooth"
                  disabled={isPending}
                  data-ocid="btn-reset-submit"
                >
                  {isPending ? "Sending…" : "Send Reset Instructions"}
                </Button>
              </form>
            </>
          ) : (
            <div className="text-center py-2">
              <div className="w-12 h-12 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-6 h-6 text-accent" />
              </div>
              <h2 className="font-display font-semibold text-lg text-foreground mb-2">
                Check your email
              </h2>
              <p className="text-xs text-muted-foreground mb-1">
                Reset instructions sent to
              </p>
              <p className="text-sm font-mono text-foreground font-medium mb-5 flex items-center justify-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-primary" />
                {submittedEmail}
              </p>
              <p className="text-xs text-muted-foreground">
                Didn't receive it?{" "}
                <button
                  className="text-primary hover:text-primary/80 font-medium transition-smooth underline underline-offset-2"
                  onClick={() => setSubmitted(false)}
                  type="button"
                  data-ocid="btn-resend"
                >
                  Try again
                </button>
              </p>
            </div>
          )}
        </div>

        <div className="flex justify-center mt-4">
          <Link
            to="/login"
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-smooth"
            data-ocid="link-back-to-login"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
