import { StatusBadge } from "@/components/ui/StatusBadge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth";
import { useDeviceStore } from "@/store/devices";
import { useRouter } from "@tanstack/react-router";
import { Bell, Menu, Wifi } from "lucide-react";

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const { user } = useAuthStore();
  const { devices, alerts } = useDeviceStore();
  const router = useRouter();
  const unread = alerts.filter((a) => !a.acknowledged).length;
  const onlineCount = devices.filter((d) => d.isOnline).length;
  const hasLeak = devices.some((d) => d.status === "leak_detected");

  return (
    <header
      className={cn(
        "flex items-center justify-between px-4 md:px-6 h-14 border-b border-border header-accent",
        "bg-card transition-smooth",
      )}
      data-ocid="app-header"
    >
      {/* Left: mobile menu + logo */}
      <div className="flex items-center gap-3 min-w-0">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden h-8 w-8 text-muted-foreground"
          onClick={onMenuClick}
          aria-label="Open menu"
          data-ocid="btn-menu"
        >
          <Menu className="w-4 h-4" />
        </Button>
        <div className="flex items-center gap-2 md:hidden">
          <Wifi className="w-4 h-4 text-primary" />
          <span className="font-display font-bold text-sm tracking-wide text-foreground">
            SENTRON
          </span>
        </div>
      </div>

      {/* Center: system status */}
      <div className="hidden md:flex items-center gap-3">
        <StatusBadge
          status={hasLeak ? "leak_detected" : "safe"}
          label={hasLeak ? "Leak Detected" : "System Safe"}
          pulse={hasLeak}
        />
        <span className="text-xs text-muted-foreground font-mono">
          {onlineCount}/{devices.length} devices online
        </span>
      </div>

      {/* Right: notifications + user */}
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="relative h-8 w-8 text-muted-foreground hover:text-foreground"
          aria-label={`Notifications (${unread} unread)`}
          data-ocid="btn-notifications"
          onClick={() => router.navigate({ to: "/alerts" })}
        >
          <Bell className="w-4 h-4" />
          {unread > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-destructive animate-alert-pulse" />
          )}
        </Button>
        {user && (
          <div className="flex items-center gap-2 pl-2 border-l border-border">
            <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
              <span className="text-xs font-bold text-primary font-display">
                {user.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <span className="hidden sm:block text-xs font-medium text-foreground truncate max-w-28">
              {user.name}
            </span>
          </div>
        )}
      </div>
    </header>
  );
}
