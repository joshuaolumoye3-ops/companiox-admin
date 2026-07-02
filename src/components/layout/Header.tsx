import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, Bell, User } from "lucide-react";
import { ALL_NAV_ITEMS } from "@/constants/nav";
import { useAuthStore } from "@/store/authStore";
import { usePageHeaderStore } from "@/store/pageHeaderStore";
import { StatusBadge } from "@/components/ui/StatusBadge";

export function Header() {
  const { pathname } = useLocation();
  const admin = useAuthStore((s) => s.admin);
  const breadcrumbs = usePageHeaderStore((s) => s.breadcrumbs);
  const badge = usePageHeaderStore((s) => s.badge);

  const activeItem = ALL_NAV_ITEMS.find((item) =>
    pathname.startsWith(item.path),
  );
  const title = activeItem?.label ?? "Dashboard";

  const today = new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <header className="h-16 sticky top-0 z-10 flex items-center justify-between gap-4 px-6 bg-surface border-b border-border">
      {breadcrumbs ? (
        <div className="flex items-center gap-3">
          <Link
            to={breadcrumbs[0].to ?? "/dashboard"}
            className="text-text-secondary hover:text-text-primary"
          >
            <ArrowLeft size={18} />
          </Link>
          <nav className="flex items-center gap-2 text-sm">
            {breadcrumbs.map((b, i) => (
              <span key={i} className="flex items-center gap-2">
                {i > 0 && <span className="text-text-muted">/</span>}
                {b.to ? (
                  <Link
                    to={b.to}
                    className="text-text-secondary hover:text-text-primary"
                  >
                    {b.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-text-primary">
                    {b.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
          {badge && <StatusBadge label={badge.label} tone={badge.tone} />}
        </div>
      ) : (
        <h1 className="text-lg font-semibold text-text-primary">{title}</h1>
      )}

      <div className="flex items-center gap-4">
        <span className="hidden sm:block text-sm text-text-secondary">
          Today: {today}
        </span>

        <button
          type="button"
          className="relative p-2 rounded-lg hover:bg-surface-muted text-text-secondary"
          aria-label="Notifications"
        >
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-danger" />
        </button>

        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-brand-sky text-brand-blue-dark flex items-center justify-center">
            <User size={18} />
          </div>
          <span className="hidden sm:block text-sm font-semibold text-text-primary">
            {admin?.name ?? "Super Admin"}
          </span>
        </div>
      </div>
    </header>
  );
}
