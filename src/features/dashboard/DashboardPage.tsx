import clsx from "clsx";
import {
  ClipboardList,
  Wallet,
  Sparkles,
  Users,
  Zap,
  Loader2,
} from "lucide-react";
import { StatCard } from "@/components/ui/StatCard";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";
import { formatCurrencyAmount } from "@/utils/currency";
import { useDashboard } from "./useDashboard";
import type { AdminBooking } from "./dashboardApi";

const BOOKING_STATUS_TONE: Record<string, StatusTone> = {
  COMPLETED: "green",
  MATCHING: "amber",
  IN_PROGRESS: "blue",
  CONFIRMED: "blue",
  CANCELLED: "gray",
  DISPUTED: "red",
};

function formatCurrency(amount: number, currency: string) {
  return formatCurrencyAmount(amount, currency);
}

function formatBookingAmount(amount: number, currency: string) {
  return formatCurrencyAmount(amount, currency);
}

export function DashboardPage() {
  const { stats, chart, bookings, isLoading, error } = useDashboard();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 size={28} className="animate-spin text-brand-blue" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
        {error}
      </div>
    );
  }

  if (!stats || !chart) return null;

  const STATS = [
    {
      label: "TOTAL BOOKINGS",
      value: stats.bookings.total.toLocaleString(),
      delta: `${stats.bookings.upcoming} upcoming`,
      deltaTone: "neutral" as const,
      icon: ClipboardList,
      iconBg: "bg-amber-50",
      iconColor: "text-amber-600",
    },
    {
      label: "REVENUE (MTD)",
      value: formatCurrency(stats.revenue.current_month, stats.revenue.currency),
      delta: `All time: ${formatCurrency(stats.revenue.all_time, stats.revenue.currency)}`,
      deltaTone: "positive" as const,
      icon: Wallet,
      iconBg: "bg-yellow-50",
      iconColor: "text-yellow-600",
    },
    {
      label: "ACTIVE CLEANERS",
      value: stats.cleaners.approved.toLocaleString(),
      delta: `${stats.cleaners.total} total`,
      deltaTone: "neutral" as const,
      icon: Sparkles,
      iconBg: "bg-sky-50",
      iconColor: "text-sky-600",
    },
    {
      label: "CUSTOMERS",
      value: stats.clients.total.toLocaleString(),
      delta: undefined,
      deltaTone: "neutral" as const,
      icon: Users,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      label: "IN PROGRESS",
      value: stats.bookings.in_progress.toLocaleString(),
      delta: `${stats.bookings.disputed} disputed`,
      deltaTone: "neutral" as const,
      icon: Zap,
      iconBg: "bg-amber-50",
      iconColor: "text-amber-500",
    },
  ];

  const maxRevenue = Math.max(...chart.series.map((d) => d.revenue), 1);
  const chartData = chart.series.map((d) => ({
    day: new Date(d.date).toLocaleDateString("en-GB", { weekday: "short" }),
    value: Math.round((d.revenue / maxRevenue) * 100),
    peak: d.revenue === maxRevenue && maxRevenue > 0,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">Overview</h2>
          <p className="mt-1 text-sm text-text-secondary">
            Today's platform snapshot
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary">
            <option>Last 30 days</option>
          </select>
          <button
            type="button"
            className="rounded-lg bg-brand-blue px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark"
          >
            Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {STATS.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="rounded-xl bg-surface border border-border p-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-semibold text-text-primary">
            Revenue — {chart.start_date} to {chart.end_date}
          </h3>
        </div>
        {chartData.length === 0 ? (
          <p className="text-sm text-text-muted">No revenue data yet.</p>
        ) : (
          <>
            <div className="flex h-40 gap-1 overflow-x-auto">
              {chartData.map((d, i) => (
                <div
                  key={i}
                  className="flex h-full flex-1 min-w-[8px] flex-col justify-end"
                >
                  <div
                    className={clsx(
                      "w-full rounded-t-md",
                      d.peak ? "bg-chart-bar-peak" : "bg-chart-bar",
                    )}
                    style={{ height: `${Math.max(d.value, 2)}%` }}
                  />
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="rounded-xl bg-surface border border-border">
        <div className="flex items-center justify-between p-5 pb-4">
          <h3 className="font-semibold text-text-primary">Recent Bookings</h3>
          <a href="/bookings"
            type="button"
            className="text-sm font-medium text-brand-blue hover:underline"
          >
            View all →
          </a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-t border-border text-left text-[11px] uppercase tracking-wide text-text-muted">
                <th className="px-5 py-2 font-semibold">ID</th>
                <th className="px-5 py-2 font-semibold">Customer</th>
                <th className="px-5 py-2 font-semibold">Service</th>
                <th className="px-5 py-2 font-semibold">Date</th>
                <th className="px-5 py-2 font-semibold">Cleaner</th>
                <th className="px-5 py-2 font-semibold">Amount</th>
                <th className="px-5 py-2 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-8 text-center text-text-muted">
                    No recent bookings.
                  </td>
                </tr>
              ) : (
                bookings.map((b: AdminBooking) => (
                  <tr key={b.id} className="border-t border-border">
                    <td className="px-5 py-3 font-medium text-text-primary">
                      #{b.id.slice(0, 8)}
                    </td>
                    <td className="px-5 py-3 text-text-primary">
                      {b.client_name}
                    </td>
                    <td className="px-5 py-3 text-text-secondary">
                      {b.service_name}
                    </td>
                    <td className="px-5 py-3 text-text-secondary">
                      {b.scheduled_date} {b.scheduled_time}
                    </td>
                    <td className="px-5 py-3 text-text-secondary">
                      {b.cleaner_name ?? "—"}
                    </td>
                    <td className="px-5 py-3 font-medium text-text-primary">
                      {formatBookingAmount(b.total_price, stats.revenue.currency)}
                    </td>
                    <td className="px-5 py-3">
                      <StatusBadge
                        label={b.status}
                        tone={BOOKING_STATUS_TONE[b.status] ?? "gray"}
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}