import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import clsx from "clsx";
import { LogOut } from "lucide-react";
import { NAV_GROUPS } from "@/constants/nav";
import { useAuthStore } from "@/store/authStore";
import { fetchDashboardStats, type DashboardStats } from "@/features/dashboard/dashboardApi";

export function Sidebar({
  mobileMenuOpen = false,
  onCloseMobileMenu,
}: {
  mobileMenuOpen?: boolean;
  onCloseMobileMenu?: () => void;
}) {
  const navigate = useNavigate();
  const logout = useAuthStore((s) => s.logout);
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    let mounted = true;

    const loadStats = async () => {
      try {
        const nextStats = await fetchDashboardStats();
        if (mounted) setStats(nextStats);
      } catch {
        // Sidebar badges are supplementary; keep navigation usable if the
        // dashboard request temporarily fails.
      }
    };

    void loadStats();
    const interval = window.setInterval(loadStats, 30_000);
    return () => {
      mounted = false;
      window.clearInterval(interval);
    };
  }, []);

  function handleLogout() {
    logout();
    navigate("/signin");
  }

  return (
    <>
      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={onCloseMobileMenu}
        />
      )}

      <aside
        className={clsx(
          "fixed lg:sticky left-0 top-0 h-screen w-64 shrink-0 z-40 bg-brand-navy text-white flex flex-col transition-transform duration-300",
          "lg:translate-x-0 lg:flex",
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="h-16 flex items-center gap-3 px-5 border-b border-white/10">
          <div className="w-9 h-9 rounded-lg bg-brand-blue flex items-center justify-center font-bold text-sm shrink-0">
            C
          </div>
          <div>
            <p className="font-bold text-sm leading-none">CleanNow</p>
            <p className="text-xs text-white/50 mt-1">Admin Panel</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-white/40">
                {group.label}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const liveBadge = item.path === "/bookings"
                    ? stats?.bookings.in_progress
                    : item.path === "/cleaners"
                      ? stats?.cleaners.under_review
                      : item.badge;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={onCloseMobileMenu}
                      className={({ isActive }) =>
                        clsx(
                          "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                          isActive
                            ? "bg-brand-blue text-white"
                            : "text-white/70 hover:bg-white/5 hover:text-white",
                        )
                      }
                    >
                      <Icon size={18} strokeWidth={2} className="shrink-0" />
                      <span className="flex-1">{item.label}</span>
                      {liveBadge != null && liveBadge > 0 && (
                        <span
                          className={clsx(
                            "min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-semibold flex items-center justify-center",
                            item.badgeTone === "red"
                              ? "bg-danger text-white"
                              : "bg-warning text-white",
                          )}
                        >
                          {liveBadge}
                        </span>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-white/10 p-3">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-red-300 hover:bg-white/5 transition-colors"
          >
            <LogOut size={18} />
            Log Out
          </button>
        </div>
      </aside>
    </>
  );
}
