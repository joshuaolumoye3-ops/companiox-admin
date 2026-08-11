import { useMemo } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { Search, Download, Loader2 } from "lucide-react";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";
import {
  ResponsiveTable,
  type ResponsiveTableColumn,
} from "@/components/ui/ResponsiveTable";
import { useCleanersList } from "./useCleanersList";
import type { AdminCleaner } from "./cleanersApi";

const FILTERS = [
  "All",
  "Approved",
  "Draft",
  "Under Review",
  "Suspended",
  "Rejected",
] as const;

const STATUS_TONE: Record<string, StatusTone> = {
  approved: "green",
  draft: "gray",
  under_review: "amber",
  suspended: "red",
  rejected: "red",
  "": "gray",
};

function statusLabel(status: string) {
  if (!status) return "Unset";
  return status
    .split("_")
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");
}

function formatDate(dateStr: string) {
  if (dateStr.startsWith("0001-01-01")) return "—";
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function CleanersPage() {
  const {
    cleaners,
    total,
    totalPages,
    page,
    setPage,
    statusFilter,
    setStatusFilter,
    search,
    setSearch,
    isLoading,
    error,
  } = useCleanersList();

  // Derived from the current page only — the API doesn't expose global
  // status breakdown, so these reflect what's loaded, not the full dataset.
  const summary = useMemo(() => {
    const pendingCount = cleaners.filter(
      (c) => c.status === "draft" || c.status === "under_review",
    ).length;
    const approvedCount = cleaners.filter((c) => c.status === "approved").length;
    const suspendedCount = cleaners.filter((c) => c.status === "suspended").length;
    const ratedCleaners = cleaners.filter((c) => c.average_rating > 0);
    const avgRating =
      ratedCleaners.length > 0
        ? (
            ratedCleaners.reduce((sum, c) => sum + c.average_rating, 0) /
            ratedCleaners.length
          ).toFixed(1)
        : "—";

    return [
      { label: "TOTAL", value: String(total) },
      {
        label: "APPROVED (PAGE)",
        value: String(approvedCount),
        valueTone: "text-success",
      },
      {
        label: "PENDING APPROVAL (PAGE)",
        value: String(pendingCount),
        valueTone: "text-warning",
      },
      { label: "AVG RATING (PAGE)", value: avgRating === "—" ? avgRating : `${avgRating} ★` },
      {
        label: "SUSPENDED (PAGE)",
        value: String(suspendedCount),
        valueTone: "text-danger",
      },
    ];
  }, [cleaners, total]);

  const pendingOnPage = cleaners.filter(
    (c) => c.status === "draft" || c.status === "under_review",
  ).length;

  const handleExportCSV = () => {
    const headers = [
      "Name",
      "Email",
      "Phone",
      "Status",
      "Rating",
      "Tier",
      "Completed Jobs",
      "Commission Rate",
      "Joined",
    ];
    const rows = cleaners.map((c) => [
      c.full_name,
      c.email,
      c.phone_number,
      c.status,
      c.average_rating,
      c.tier,
      c.completed_jobs,
      `${Math.round(c.commission_rate * 100)}%`,
      c.created_at,
    ]);
    const csv = [headers, ...rows].map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `cleaners-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const columns: ResponsiveTableColumn<AdminCleaner>[] = [
    {
      key: "full_name",
      label: "Cleaner",
      render: (c) => (
        <Link
          to={`/cleaners/${c.id}`}
          className="font-medium text-brand-blue hover:underline"
        >
          {c.full_name}
        </Link>
      ),
    },
    {
      key: "email",
      label: "Email",
      hideOnMobile: true,
      render: (c) => <span className="text-text-secondary">{c.email}</span>,
    },
    {
      key: "phone_number",
      label: "Phone",
      hideOnMobile: true,
      render: (c) => (
        <span className="text-text-secondary">{c.phone_number || "—"}</span>
      ),
    },
    {
      key: "average_rating",
      label: "Rating",
      hideOnMobile: true,
      render: (c) => (
        <span className="font-medium text-amber-500">
          {c.average_rating > 0 ? `★ ${c.average_rating.toFixed(1)}` : "★ —"}
        </span>
      ),
    },
    {
      key: "tier",
      label: "Tier",
      hideOnMobile: true,
      render: (c) => (
        <span className="text-text-secondary capitalize">{c.tier.replace(/_/g, " ")}</span>
      ),
    },
    {
      key: "completed_jobs",
      label: "Jobs",
      hideOnMobile: true,
      render: (c) => <span className="text-text-secondary">{c.completed_jobs}</span>,
    },
    {
      key: "commission_rate",
      label: "Commission",
      hideOnMobile: true,
      render: (c) => (
        <span className="text-text-secondary">
          {Math.round(c.commission_rate * 100)}%
        </span>
      ),
    },
    {
      key: "created_at",
      label: "Joined",
      hideOnMobile: true,
      render: (c) => (
        <span className="text-text-secondary">{formatDate(c.created_at)}</span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (c) => (
        <StatusBadge
          label={statusLabel(c.status)}
          tone={STATUS_TONE[c.status] ?? "gray"}
        />
      ),
    },
    {
      key: "action",
      label: "Actions",
      render: (c) =>
        c.status === "draft" || c.status === "under_review" ? (
          <Link
            to={`/cleaners/${c.id}/verify`}
            className="rounded-lg bg-amber-100 px-3 py-1.5 text-xs font-semibold text-warning hover:bg-amber-200"
          >
            Review
          </Link>
        ) : c.status === "suspended" ? (
          <Link
            to={`/cleaners/${c.id}/actions`}
            className="rounded-lg bg-danger px-3 py-1.5 text-xs font-semibold text-white hover:bg-danger/90"
          >
            Review
          </Link>
        ) : (
          <Link
            to={`/cleaners/${c.id}`}
            className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-text-secondary hover:bg-surface-muted"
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
          <h2 className="text-xl font-bold text-text-primary">All Cleaners</h2>
          <p className="mt-1 text-sm text-text-secondary">
            {isLoading ? "Loading..." : `${total} registered cleaning professionals`}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {pendingOnPage > 0 && (
            <StatusBadge label={`${pendingOnPage} Pending Approval`} tone="amber" />
          )}
          <button
            type="button"
            onClick={handleExportCSV}
            className="flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
          >
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {summary.map((s) => (
          <div
            key={s.label}
            className="rounded-xl bg-surface border border-border p-5"
          >
            <p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">
              {s.label}
            </p>
            <p
              className={clsx(
                "mt-2 text-2xl font-bold",
                s.valueTone ?? "text-text-primary",
              )}
            >
              {s.value}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-surface border border-border">
        <div className="flex flex-wrap items-center gap-3 p-4 md:p-5 pb-4">
          <h3 className="font-semibold text-text-primary mr-2">
            Cleaner Accounts
          </h3>

          <div className="relative flex-1 min-w-[220px] max-w-xs">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search cleaner name, email"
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
                  "rounded-2xl px-3 py-2 text-sm font-medium transition-colors",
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

        <div className="px-4 md:px-5 pb-4">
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
              data={cleaners}
              keyExtractor={(c) => c.id}
              emptyMessage="No cleaners match this filter."
            />
          )}
        </div>

        {totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-3 p-5 pt-4 border-t border-border">
            <p className="text-sm text-text-secondary">
              Page {page} of {totalPages} · {total} cleaners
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
              {Array.from({ length: totalPages }, (_, i) => i + 1)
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
                disabled={page >= totalPages}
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