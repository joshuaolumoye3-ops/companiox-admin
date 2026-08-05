import { useState } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { Sparkles, Loader2, AlertCircle } from "lucide-react";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";
import {
  ResponsiveTable,
  type ResponsiveTableColumn,
} from "@/components/ui/ResponsiveTable";
import { usePayoutsList, PAYOUT_FILTERS } from "./usePayoutsList";
import { usePayoutsSummary } from "./usePayoutsSummary";
import {
  releaseAdminPayout,
  holdAdminPayout,
  unholdAdminPayout,
  triggerAllAdminPayouts,
  type AdminPayout,
  type PayoutStatus,
} from "./payoutsApi";

const STATUS_TONE: Record<PayoutStatus, StatusTone> = {
  pending: "amber",
  processing: "blue",
  held: "red",
  paid: "green",
  failed: "gray",
};

const STATUS_LABEL: Record<PayoutStatus, string> = {
  pending: "Pending",
  processing: "Processing",
  held: "On Hold",
  paid: "Paid",
  failed: "Failed",
};

function formatMoney(amountInMinorUnits: number) {
  return `€${(amountInMinorUnits)}`;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
  });
}

function formatPeriod(start: string, end: string) {
  return `${formatDate(start)} – ${formatDate(end)}`;
}

type RowAction = "release" | "hold" | "unhold";

export function PayoutsPage() {
  const {
    payouts,
    total,
    totalPages,
    page,
    setPage,
    statusFilter,
    setStatusFilter,
    isLoading,
    error,
    refetch,
  } = usePayoutsList();

  const { summary, isLoading: isSummaryLoading, refetch: refetchSummary } =
    usePayoutsSummary();

  const [rowActionLoading, setRowActionLoading] = useState<Record<string, RowAction | undefined>>({});
  const [rowError, setRowError] = useState<Record<string, string | undefined>>({});
  const [isTriggeringAll, setIsTriggeringAll] = useState(false);

  const refreshAll = () => {
    refetch();
    refetchSummary();
  };

  const handleRelease = async (payout: AdminPayout) => {
    setRowActionLoading((s) => ({ ...s, [payout.id]: "release" }));
    setRowError((s) => ({ ...s, [payout.id]: undefined }));
    try {
      await releaseAdminPayout(payout.id);
      refreshAll();
    } catch (err: any) {
      setRowError((s) => ({
        ...s,
        [payout.id]: err?.response?.data?.message ?? "Failed to release payout.",
      }));
    } finally {
      setRowActionLoading((s) => ({ ...s, [payout.id]: undefined }));
    }
  };

  const handleHold = async (payout: AdminPayout) => {
    const reason = window.prompt(`Reason for holding ${payout.cleaner_name}'s payout:`);
    if (reason === null) return;
    if (!reason.trim()) {
      setRowError((s) => ({ ...s, [payout.id]: "A hold reason is required." }));
      return;
    }
    setRowActionLoading((s) => ({ ...s, [payout.id]: "hold" }));
    setRowError((s) => ({ ...s, [payout.id]: undefined }));
    try {
      await holdAdminPayout(payout.id, { reason: reason.trim() });
      refreshAll();
    } catch (err: any) {
      setRowError((s) => ({
        ...s,
        [payout.id]: err?.response?.data?.message ?? "Failed to hold payout.",
      }));
    } finally {
      setRowActionLoading((s) => ({ ...s, [payout.id]: undefined }));
    }
  };

  const handleUnhold = async (payout: AdminPayout) => {
    if (!window.confirm(`Move ${payout.cleaner_name}'s payout back to pending?`)) return;
    setRowActionLoading((s) => ({ ...s, [payout.id]: "unhold" }));
    setRowError((s) => ({ ...s, [payout.id]: undefined }));
    try {
      await unholdAdminPayout(payout.id);
      refreshAll();
    } catch (err: any) {
      setRowError((s) => ({
        ...s,
        [payout.id]: err?.response?.data?.message ?? "Failed to unhold payout.",
      }));
    } finally {
      setRowActionLoading((s) => ({ ...s, [payout.id]: undefined }));
    }
  };

  const handleTriggerAll = async () => {
    if (!window.confirm("Release every pending payout now? This can't be undone.")) return;
    setIsTriggeringAll(true);
    try {
      const result = await triggerAllAdminPayouts();
      window.alert(
        `Processed ${result.total_processed}: ${result.succeeded} succeeded, ${result.failed} failed.`,
      );
      refreshAll();
    } catch (err: any) {
      window.alert(err?.response?.data?.message ?? "Failed to trigger payouts.");
    } finally {
      setIsTriggeringAll(false);
    }
  };

  const columns: ResponsiveTableColumn<AdminPayout>[] = [
    {
      key: "cleaner_name",
      label: "Cleaner",
      render: (p) => (
        <span className="font-medium text-text-primary">{p.cleaner_name}</span>
      ),
    },
    {
      key: "period",
      label: "Period",
      hideOnMobile: true,
      render: (p) => (
        <span className="text-xs text-text-secondary">
          {formatPeriod(p.period_start, p.period_end)}
        </span>
      ),
    },
    {
      key: "booking_count",
      label: "Jobs",
      hideOnMobile: true,
      render: (p) => <span className="text-text-secondary">{p.booking_count}</span>,
    },
    {
      key: "amount",
      label: "Gross",
      render: (p) => (
        <span className="font-medium text-text-primary">{formatMoney(p.amount)}</span>
      ),
    },
    {
      key: "commission",
      label: "Commission",
      hideOnMobile: true,
      render: (p) => (
        <span className="font-medium text-success">
          {formatMoney(p.amount - p.net_amount)}
        </span>
      ),
    },
    {
      key: "net_amount",
      label: "Net Payout",
      render: (p) => (
        <span className="font-semibold text-text-primary">{formatMoney(p.net_amount)}</span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (p) => <StatusBadge label={STATUS_LABEL[p.status]} tone={STATUS_TONE[p.status]} />,
    },
    {
      key: "actions",
      label: "Actions",
      render: (p) => {
        const busy = rowActionLoading[p.id];
        return (
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 flex-wrap">
              {p.status === "pending" && (
                <>
                  <button
                    type="button"
                    disabled={!!busy}
                    onClick={() => handleRelease(p)}
                    className="flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-success hover:bg-emerald-100 transition-colors disabled:opacity-50"
                  >
                    {busy === "release" && <Loader2 size={12} className="animate-spin" />}
                    Release
                  </button>
                  <button
                    type="button"
                    disabled={!!busy}
                    onClick={() => handleHold(p)}
                    className="flex items-center gap-1 rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-semibold text-warning hover:bg-amber-100 transition-colors disabled:opacity-50"
                  >
                    {busy === "hold" && <Loader2 size={12} className="animate-spin" />}
                    Hold
                  </button>
                </>
              )}
              {p.status === "held" && (
                <>
                  <button
                    type="button"
                    disabled={!!busy}
                    onClick={() => handleRelease(p)}
                    className="flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-success hover:bg-emerald-100 transition-colors disabled:opacity-50"
                  >
                    {busy === "release" && <Loader2 size={12} className="animate-spin" />}
                    Release
                  </button>
                  <button
                    type="button"
                    disabled={!!busy}
                    onClick={() => handleUnhold(p)}
                    className="flex items-center gap-1 rounded-lg bg-slate-50 px-3 py-1.5 text-xs font-semibold text-text-secondary hover:bg-slate-100 transition-colors disabled:opacity-50"
                  >
                    {busy === "unhold" && <Loader2 size={12} className="animate-spin" />}
                    Unhold
                  </button>
                </>
              )}
              <Link
                to={`/payouts/${p.id}`}
                className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-text-secondary hover:bg-surface-muted transition-colors"
              >
                View
              </Link>
            </div>
            {rowError[p.id] && (
              <span className="text-[11px] text-danger">{rowError[p.id]}</span>
            )}
          </div>
        );
      },
    },
  ];

  const summaryCards = [
    {
      label: "PENDING",
      bucket: summary?.pending,
      valueTone: "text-warning",
    },
    {
      label: "PROCESSING",
      bucket: summary?.processing,
      valueTone: "text-brand-blue",
    },
    {
      label: "PAID THIS WEEK",
      bucket: summary?.paidThisWeek,
      valueTone: "text-success",
    },
    {
      label: "ON HOLD",
      bucket: summary?.held,
      valueTone: "text-danger",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">Cleaner Payouts</h2>
          <p className="mt-1 text-sm text-text-secondary">Manage weekly payout cycle</p>
        </div>
        <button
          type="button"
          onClick={handleTriggerAll}
          disabled={isTriggeringAll}
          className="flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-2 text-sm font-semibold text-success hover:bg-emerald-100 disabled:opacity-50"
        >
          {isTriggeringAll ? (
            <Loader2 size={15} className="animate-spin" />
          ) : (
            <Sparkles size={15} />
          )}
          Trigger All Payouts
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {summaryCards.map((s) => (
          <div key={s.label} className="rounded-xl bg-surface border border-border p-5">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">
              {s.label}
            </p>
            {isSummaryLoading || !s.bucket ? (
              <p className="mt-2 text-2xl font-bold text-text-muted">—</p>
            ) : (
              <p className={clsx("mt-2 text-2xl font-bold", s.valueTone)}>
                {formatMoney(s.bucket.totalAmount)}
              </p>
            )}
            <p className="mt-1 text-xs text-text-muted">
              {s.bucket ? `${s.bucket.count} payout${s.bucket.count === 1 ? "" : "s"}` : ""}
              {s.bucket?.capped ? " (100+)" : ""}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-surface border border-border">
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 md:p-5 pb-4">
          <h3 className="font-semibold text-text-primary">Payout Queue</h3>
          <div className="flex items-center gap-2">
            {PAYOUT_FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setStatusFilter(f)}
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

        {error && (
          <div className="mx-4 md:mx-5 mb-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-danger">
            <AlertCircle size={16} className="shrink-0" />
            {error}
          </div>
        )}

        {isLoading ? (
          <div className="flex items-center justify-center gap-2 py-16 text-text-secondary">
            <Loader2 size={18} className="animate-spin" />
            Loading payouts...
          </div>
        ) : payouts.length === 0 ? (
          <div className="py-16 text-center text-sm text-text-secondary">No payouts found.</div>
        ) : (
          <ResponsiveTable columns={columns} data={payouts} keyExtractor={(p) => p.id} />
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 p-4 md:p-5 pt-4 border-t border-border">
          <p className="text-sm text-text-secondary">
            {total === 0
              ? "Showing 0 payouts"
              : `Showing ${(page - 1) * 20 + 1}–${Math.min(page * 20, total)} of ${total.toLocaleString()}`}
          </p>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className="h-8 w-8 rounded-lg border border-border text-sm font-medium text-text-secondary hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-50"
            >
              ‹
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
              .reduce<number[]>((acc, p) => {
                if (acc.length && p - acc[acc.length - 1] > 1) acc.push(-1);
                acc.push(p);
                return acc;
              }, [])
              .map((p, idx) =>
                p === -1 ? (
                  <span key={`ellipsis-${idx}`} className="px-1 border border-border text-text-muted">
                    …
                  </span>
                ) : (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPage(p)}
                    className={clsx(
                      "h-8 w-8 rounded-lg border border-border text-sm font-medium",
                      p === page
                        ? "bg-brand-blue text-white"
                        : "text-text-secondary hover:bg-surface-muted",
                    )}
                  >
                    {p}
                  </button>
                ),
              )}
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
              className="h-8 w-8 rounded-lg border border-border text-sm font-medium text-text-secondary hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-50"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}