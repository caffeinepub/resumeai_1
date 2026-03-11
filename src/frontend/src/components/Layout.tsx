import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { Link, useLocation } from "@tanstack/react-router";
import { Clock, FileText, LayoutDashboard, LogOut, Zap } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useGetCurrentPlan, useGetUserProfile } from "../hooks/useQueries";

const navItems = [
  {
    to: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    ocid: "nav.dashboard_link",
  },
  {
    to: "/history",
    label: "Download History",
    icon: Clock,
    ocid: "nav.history_link",
  },
  {
    to: "/upgrade",
    label: "Upgrade to Pro",
    icon: Zap,
    ocid: "nav.upgrade_link",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const { logout, principal } = useAuth();
  const { data: plan } = useGetCurrentPlan();
  const { data: profile } = useGetUserProfile();

  const displayName = profile?.name || principal?.slice(0, 8) || "User";
  const initials = displayName.slice(0, 2).toUpperCase();
  const isPro = plan?.planName?.toLowerCase().includes("pro");

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* ── Sidebar ── */}
      <aside className="w-64 flex-shrink-0 bg-sidebar sidebar-glow flex flex-col">
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-sidebar-border">
          <div
            className="w-9 h-9 rounded-xl bg-sidebar-primary flex items-center justify-center"
            style={{ boxShadow: "0 2px 12px oklch(0.65 0.18 240 / 0.3)" }}
          >
            <FileText className="w-4.5 h-4.5 text-sidebar-primary-foreground" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display font-bold text-sidebar-foreground text-base tracking-tight">
              ResumeAI
            </span>
            <span className="text-[9px] text-sidebar-foreground/50 tracking-widest uppercase mt-0.5">
              by Arunava
            </span>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-5 space-y-0.5">
          {navItems.map((item) => {
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                data-ocid={item.ocid}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? "bg-sidebar-accent text-primary"
                    : "text-sidebar-foreground/60 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
                }`}
              >
                <item.icon
                  className={`w-4 h-4 transition-colors ${
                    active ? "text-primary" : ""
                  }`}
                />
                {item.label}
                {active && (
                  <div
                    className="ml-auto w-1 h-4 rounded-full bg-primary"
                    style={{ boxShadow: "0 0 8px oklch(0.65 0.18 240 / 0.6)" }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* User footer */}
        <div className="border-t border-sidebar-border p-4">
          <div className="flex items-center gap-3 mb-3">
            <Avatar
              className="w-9 h-9"
              style={{ boxShadow: "0 0 0 2px oklch(0.65 0.18 240 / 0.5)" }}
            >
              <AvatarFallback className="bg-primary text-primary-foreground text-xs font-bold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">
                {displayName}
              </p>
              <Badge
                variant={isPro ? "default" : "secondary"}
                className={`text-[10px] mt-0.5 ${
                  isPro ? "bg-primary text-primary-foreground border-0" : ""
                }`}
              >
                {isPro ? "Pro" : "Free"}
              </Badge>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={logout}
            data-ocid="nav.logout_button"
            className="w-full justify-start text-sidebar-foreground/50 hover:text-sidebar-foreground hover:bg-sidebar-accent/60 text-xs"
          >
            <LogOut className="w-3.5 h-3.5 mr-2" />
            Logout
          </Button>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="flex-1 overflow-y-auto">{children}</main>

      <Toaster />
    </div>
  );
}
