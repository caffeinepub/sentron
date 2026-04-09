import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth";
import { useDeviceStore } from "@/store/devices";
import { Link, useLocation } from "@tanstack/react-router";
import { BellRing, Cpu, LayoutDashboard, LogOut, Wifi } from "lucide-react";

const navItems = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "Devices", path: "/devices", icon: Cpu },
  { label: "Alerts", path: "/alerts", icon: BellRing },
];

interface SidebarProps {
  onClose?: () => void;
}

export function Sidebar({ onClose }: SidebarProps) {
  const { pathname } = useLocation();
  const { logout, user } = useAuthStore();
  const { alerts } = useDeviceStore();
  const unread = alerts.filter((a) => !a.acknowledged).length;

  return (
    <aside className="flex flex-col h-full bg-sidebar border-r border-sidebar-border">
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-sidebar-border">
        <div className="w-8 h-8 rounded-md bg-primary/20 border border-primary/40 flex items-center justify-center">
          <Wifi className="w-4 h-4 text-primary" />
        </div>
        <div className="min-w-0">
          <p className="font-display font-bold text-sm text-foreground tracking-wide">
            SENTRON
          </p>
          <p className="text-xs text-muted-foreground font-mono">
            Gas Safety System
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1" data-ocid="sidebar-nav">
        {navItems.map(({ label, path, icon: Icon }) => {
          const active = pathname === path || pathname.startsWith(`${path}/`);
          return (
            <Link
              key={path}
              to={path}
              onClick={onClose}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-body transition-smooth group",
                active
                  ? "bg-primary/15 text-primary border border-primary/25"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              )}
              data-ocid={`nav-${label.toLowerCase()}`}
            >
              <Icon
                className={cn(
                  "w-4 h-4 flex-shrink-0",
                  active
                    ? "text-primary"
                    : "text-muted-foreground group-hover:text-sidebar-accent-foreground",
                )}
              />
              <span className="flex-1 min-w-0">{label}</span>
              {label === "Alerts" && unread > 0 && (
                <span className="text-xs font-mono font-bold bg-destructive text-destructive-foreground rounded-full w-5 h-5 flex items-center justify-center">
                  {unread > 9 ? "9+" : unread}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User footer */}
      <div className="px-4 py-4 border-t border-sidebar-border">
        {user && (
          <div className="flex items-center gap-3 mb-3 min-w-0">
            <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0">
              <span className="text-xs font-bold text-primary font-display">
                {user.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-foreground truncate">
                {user.name}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {user.email}
              </p>
            </div>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start gap-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 text-xs"
          onClick={logout}
          data-ocid="btn-logout"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign Out
        </Button>
      </div>
    </aside>
  );
}
