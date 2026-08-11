import { useEffect } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { Search, Download, Loader2 } from "lucide-react";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";
import {
  ResponsiveTable,
  type ResponsiveTableColumn,
} from "@/components/ui/ResponsiveTable";
import { usePageHeaderStore } from "@/store/pageHeaderStore";
import { useCurrencyStore } from "@/store/currencyStore";
import { formatCurrencyAmount } from "@/utils/currency";
import { useBookingsList } from "./useBookingsList";
import type { AdminBooking } from "./bookingsApi";

const FILTERS = [
  "All",
  "Confirmed",
  "In Progress",
  "Completed",
  "Disputed",
] as const;

const STATUS_TONE: Record<string, StatusTone> = {
  COMPLETED: "green",
  MATCHING: "amber",
  IN_PROGRESS: "blue",
  CONFIRMED: "blue",
  CANCELLED: "gray",
  DISPUTED: "red",
};

function formatAmount(amount: number, currency: string) {
  return formatCurrencyAmount(amount, currency);
}

export function BookingsListPage() {
  const clearPageHeader = usePageHeaderStore((s) => s.clearPageHeader);
  const currency = useCurrencyStore((s) => s.currency);
  const {
    items,
    meta,
    page,
    setPage,
    statusFilter,
    setStatusFilter,
    search,
    setSearch,
    isLoading,
    error,
  } = useBookingsList();

  useEffect(() => {
    clearPageHeader();
  }, [clearPageHeader]);

  const handleExportCSV = () => {
    const headers = [
      "Booking ID",
      "Customer",
      "Service",
      "Date",
      "Time",
      "Cleaner",
      "Amount",
      "Status",
    ];
    const rows = items.map((b) => [
      b.id,
      b.client_name,
      b.service_name,
      b.scheduled_date,
      b.scheduled_time,
      b.cleaner_name ?? "",
      b.total_price,
      b.status,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bookings-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const columns: ResponsiveTableColumn<AdminBooking>[] = [
    {
      key: "id",
      label: "Booking ID",
      render: (item) => (
        <Link
          to={`/bookings/${item.id}`}
          className="text-brand-blue hover:underline font-medium"
        >
          #{item.id.slice(0, 8)}
        </Link>
      ),
    },
    {
      key: "client_name",
      label: "Customer",
      render: (item) => (
        <span className="text-text-primary">{item.client_name}</span>
      ),
    },
    {
      key: "service_name",
      label: "Service",
      render: (item) => (
        <span className="text-text-secondary">{item.service_name}</span>
      ),
    },
    {
      key: "scheduled_date",
      label: "Date & Time",
      render: (item) => (
        <span className="text-text-secondary">
          {item.scheduled_date} · {item.scheduled_time}
        </span>
      ),
      hideOnMobile: true,
    },
    {
      key: "cleaner_name",
      label: "Cleaner",
      render: (item) => (
        <span className="text-text-secondary">
          {item.cleaner_name ?? "Unassigned"}
        </span>
      ),
      hideOnMobile: true,
    },
    {
      key: "total_price",
      label: "Amount",
      render: (item) => (
        <span className="font-medium text-text-primary">
          {formatAmount(item.total_price, currency)}
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (item) => (
        <StatusBadge
          label={item.status}
          tone={STATUS_TONE[item.status] ?? "gray"}
        />
      ),
    },
    {
      key: "action",
      label: "Actions",
      render: (item) =>
        item.status === "DISPUTED" ? (
          <Link
            to={`/bookings/${item.id}/dispute`}
            className="rounded-lg bg-danger px-3 py-1.5 text-xs font-semibold text-white hover:bg-danger/90 transition-colors"
          >
            Resolve
          </Link>
        ) : (
          <Link
            to={`/bookings/${item.id}`}
            className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-text-secondary hover:bg-surface-muted transition-colors"
          >
            View
          </Link>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">All Bookings</h2>
          <p className="mt-1 text-sm text-text-secondary">
            {meta ? `${meta.total} total bookings` : "Loading..."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExportCSV}
            className="flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted transition-colors"
          >
            <Download size={16} />
            Export CSV
          </button>
          {/*<button
            type="button"
            onClick={() => navigate("/bookings")}
            className="flex items-center gap-2 rounded-lg bg-brand-blue px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark"
          >
            <Plus size={16} />
            New Booking
          </button>*/}
        </div>
      </div>

      <div className="rounded-xl bg-surface border border-border">
        <div className="flex flex-wrap items-center gap-3 p-4 md:p-5 pb-4">
          <h3 className="font-semibold text-text-primary mr-2">Bookings</h3>

          <div className="relative flex-1 min-w-fit max-w-xs">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search booking ID, customer"
              className="w-full rounded-lg border border-border bg-surface px-9 py-2 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setStatusFilter(f);
                  setPage(1);
                }}
                className={clsx(
                  "rounded-3xl px-3 py-2 text-sm font-medium transition-colors",
                  statusFilter === f
                    ? "bg-brand-blue text-white"
                    : "border border-border bg-surface text-text-secondary hover:bg-surface-muted",
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 md:p-5 pt-0">
          {isLoading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 size={24} className="animate-spin text-brand-blue" />
            </div>
          ) : error ? (
            <div className="rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-red-700">
              {error}
            </div>
          ) : (
            <ResponsiveTable
              columns={columns}
              data={items}
              keyExtractor={(item) => item.id}
              emptyMessage="No bookings match this filter."
            />
          )}
        </div>

        {meta && meta.total_pages > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 md:p-5 pt-4 border-t border-border">
            <p className="text-sm text-text-secondary">
              Page {meta.page} of {meta.total_pages} · {meta.total} bookings
            </p>
            <div className="flex items-center gap-1 overflow-x-auto">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="h-8 w-8 rounded-lg border border-border text-sm font-medium text-text-secondary hover:bg-surface-muted flex-shrink-0 disabled:opacity-40"
              >
                ‹
              </button>
              {Array.from(
                { length: meta.total_pages },
                (_, i) => i + 1,
              )
                .slice(Math.max(0, page - 3), page + 2)
                .map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPage(p)}
                    className={clsx(
                      "h-8 w-8 rounded-lg border border-border text-sm font-medium flex-shrink-0",
                      p === page
                        ? "bg-brand-blue text-white"
                        : "text-text-secondary hover:bg-surface-muted",
                    )}
                  >
                    {p}
                  </button>
                ))}
              <button
                type="button"
                disabled={page >= meta.total_pages}
                onClick={() => setPage((p) => p + 1)}
                className="h-8 w-8 rounded-lg border border-border text-sm font-medium text-text-secondary hover:bg-surface-muted flex-shrink-0 disabled:opacity-40"
              >
                ›
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}