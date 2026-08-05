import { Loader2, AlertCircle, Download } from "lucide-react";
import {
  ResponsiveTable,
  type ResponsiveTableColumn,
} from "@/components/ui/ResponsiveTable";
import { useRevenueSummary } from "./useRevenueSummary";
import type { TopEarningCleaner } from "./revenueApi";

const SERVICE_COLORS = [
  "bg-brand-blue",
  "bg-success",
  "bg-warning",
  "bg-purple-500",
  "bg-pink-500",
  "bg-cyan-500",
];

const RANK_COLORS: Record<number, string> = {
  1: "text-amber-500",
  2: "text-gray-400",
  3: "text-orange-700",
};

function formatMoney(amountInMinorUnits: number, currency: string) {
  const symbol = currency === "NGN" ? "₦" : currency === "EUR" ? "€" : `${currency} `;
  return `${symbol}${(amountInMinorUnits).toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

export function RevenuePage() {
  const { summary, isLoading, error } = useRevenueSummary();

  const handleExportRevenue = () => {
    if (!summary) return;
    const headers = ["Service", "Revenue", "Bookings"];
    const rows = summary.revenue_by_service.map((s) => [
      s.service_name,
      (s.revenue / 100).toString(),
      s.bookings_count.toString(),
    ]);

    const csv = [headers, ...rows].map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "revenue-report.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center gap-2 py-20 text-text-secondary">
        <Loader2 size={18} className="animate-spin" />
        Loading revenue data...
      </div>
    );
  }

  if (error || !summary) {
    return (
      <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-danger">
        <AlertCircle size={16} className="shrink-0" />
        {error ?? "Failed to load revenue data."}
      </div>
    );
  }

  const totalServiceRevenue = summary.revenue_by_service.reduce(
    (sum, s) => sum + s.revenue,
    0,
  );

  const commissionPercent =
    summary.total_revenue_all_time > 0
      ? Math.round(
          (summary.total_commission_earned / summary.total_revenue_all_time) * 100,
        )
      : 0;
  const payoutPercent =
    summary.total_revenue_all_time > 0
      ? Math.round(
          (summary.total_paid_to_cleaners / summary.total_revenue_all_time) * 100,
        )
      : 0;

  const monthDelta =
    summary.total_revenue_last_month > 0
      ? Math.round(
          ((summary.total_revenue_current_month - summary.total_revenue_last_month) /
            summary.total_revenue_last_month) *
            100,
        )
      : null;

  const columns: ResponsiveTableColumn<TopEarningCleaner>[] = [
    {
      key: "rank",
      label: "Rank",
      render: (_c, i) => (
        <span className={`font-bold ${RANK_COLORS[i + 1] ?? "text-text-secondary"}`}>
          #{i + 1}
        </span>
      ),
    },
    {
      key: "full_name",
      label: "Cleaner",
      render: (c) => (
        <span className="font-medium text-text-primary">{c.full_name}</span>
      ),
    },
    {
      key: "total_earned",
      label: "Total Earned",
      render: (c) => formatMoney(c.total_earned, summary.currency),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">
            Revenue Dashboard
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Financial overview
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleExportRevenue}
            className="flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
          >
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl bg-brand-navy p-5 text-white">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-white/60">
            Revenue This Month
          </p>
          <p className="mt-2 text-3xl font-bold">
            {formatMoney(summary.total_revenue_current_month, summary.currency)}
          </p>
          {monthDelta !== null ? (
            <p
              className={`mt-2 text-xs ${monthDelta >= 0 ? "text-emerald-300" : "text-red-300"}`}
            >
              {monthDelta >= 0 ? "↑" : "↓"} {Math.abs(monthDelta)}% vs last month
            </p>
          ) : (
            <p className="mt-2 text-xs text-white/60">No data for last month</p>
          )}
        </div>

        <div className="rounded-xl bg-surface border border-border p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">
            Commission Earned
          </p>
          <p className="mt-2 text-3xl font-bold text-success">
            {formatMoney(summary.total_commission_earned, summary.currency)}
          </p>
          <p className="mt-2 text-xs text-text-muted">
            {commissionPercent}% of all-time revenue
          </p>
        </div>

        <div className="rounded-xl bg-surface border border-border p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">
            Cleaner Payouts
          </p>
          <p className="mt-2 text-3xl font-bold text-text-primary">
            {formatMoney(summary.total_paid_to_cleaners, summary.currency)}
          </p>
          <p className="mt-2 text-xs text-text-muted">
            {payoutPercent}% of all-time revenue
          </p>
        </div>

        <div className="rounded-xl bg-surface border border-border p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">
            Avg Booking Value
          </p>
          <p className="mt-2 text-3xl font-bold text-text-primary">
            {formatMoney(summary.average_booking_value, summary.currency)}
          </p>
          <p className="mt-2 text-xs text-text-muted">
            All-time: {formatMoney(summary.total_revenue_all_time, summary.currency)}
          </p>
        </div>
      </div>

      <div className="rounded-xl bg-surface border border-border">
        <h3 className="border-b border-border p-4 md:p-5 pb-4 font-semibold text-text-primary">
          Revenue by Service
        </h3>
        <div className="p-4 md:p-5">
          {summary.revenue_by_service.length === 0 ? (
            <p className="text-sm text-text-secondary">No service revenue recorded yet.</p>
          ) : (
            <div className="space-y-4">
              {summary.revenue_by_service.map((s, i) => {
                const percent =
                  totalServiceRevenue > 0
                    ? Math.round((s.revenue / totalServiceRevenue) * 100)
                    : 0;
                return (
                  <div key={s.service_name}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-text-primary">
                        {s.service_name}{" "}
                        <span className="text-text-muted">
                          ({s.bookings_count} booking{s.bookings_count === 1 ? "" : "s"})
                        </span>
                      </span>
                      <span className="font-semibold text-text-primary">
                        {formatMoney(s.revenue, summary.currency)} · {percent}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-muted">
                      <div
                        className={`h-full rounded-full ${SERVICE_COLORS[i % SERVICE_COLORS.length]}`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="rounded-xl bg-surface border border-border">
        <h3 className="border-b border-border p-4 md:p-5 pb-4 font-semibold text-text-primary">
          Top Earning Cleaners
        </h3>
        <div className="p-4 md:p-5">
          {summary.top_earning_cleaners.length === 0 ? (
            <p className="text-sm text-text-secondary">No cleaner earnings recorded yet.</p>
          ) : (
            <ResponsiveTable
              columns={columns}
              data={summary.top_earning_cleaners}
              keyExtractor={(c) => c.cleaner_id}
            />
          )}
        </div>
      </div>
    </div>
  );
}