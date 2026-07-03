import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, Bell, User, Menu } from "lucide-react";
import { ALL_NAV_ITEMS } from "@/constants/nav";
import { useAuthStore } from "@/store/authStore";
import { usePageHeaderStore } from "@/store/pageHeaderStore";
import { StatusBadge } from "@/components/ui/StatusBadge";

export function Header({
  onOpenMobileMenu,
}: {
  onOpenMobileMenu?: () => void;
}) {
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
    <header className="h-16 sticky top-0 z-20 flex items-center justify-between gap-4 px-4 md:px-6 bg-surface border-b border-border">
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-lg hover:bg-surface-muted text-text-secondary"
          aria-label="Menu"
        >
          <Menu size={20} />
        </button>

        {breadcrumbs ? (
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to={breadcrumbs[0].to ?? "/dashboard"}
              className="text-text-secondary hover:text-text-primary shrink-0"
            >
              <ArrowLeft size={18} />
            </Link>
            <nav className="flex items-center gap-2 text-sm min-w-0">
              {breadcrumbs.map((b, i) => (
                <span key={i} className="flex items-center gap-2 truncate">
                  {i > 0 && <span className="text-text-muted shrink-0">/</span>}
                  {b.to ? (
                    <Link
                      to={b.to}
                      className="text-text-secondary hover:text-text-primary truncate"
                    >
                      {b.label}
                    </Link>
                  ) : (
                    <span className="font-semibold text-text-primary truncate">
                      {b.label}
                    </span>
                  )}
                </span>
              ))}
            </nav>
            {badge && <StatusBadge label={badge.label} tone={badge.tone} />}
          </div>
        ) : (
          <h1 className="text-lg font-semibold text-text-primary truncate">
            {title}
          </h1>
        )}
      </div>

      <div className="flex items-center gap-4 shrink-0">
        <span className="hidden md:block text-sm text-text-secondary whitespace-nowrap">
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
          <div className="w-9 h-9 rounded-full bg-brand-sky text-brand-blue-dark flex items-center justify-center shrink-0">
            <User size={18} />
          </div>
          <span className="hidden sm:block text-sm font-semibold text-text-primary truncate">
            {admin?.name ?? "Super Admin"}
          </span>
        </div>
      </div>
    </header>
  );
}
