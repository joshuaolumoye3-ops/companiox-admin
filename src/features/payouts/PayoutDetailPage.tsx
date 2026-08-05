import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Loader2, AlertCircle } from "lucide-react";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";
import {
  ResponsiveTable,
  type ResponsiveTableColumn,
} from "@/components/ui/ResponsiveTable";
import { usePayoutDetail } from "./usePayoutDetail";
import {
  type PayoutBookingSummary,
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

const SOURCE_LABEL: Record<string, string> = {
  system: "System",
  cleaner_request: "Cleaner request",
};

function formatMoney(amountInMinorUnits: number) {
  return `€${amountInMinorUnits}`;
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

function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const bookingColumns: ResponsiveTableColumn<PayoutBookingSummary>[] = [
  {
    key: "booking_id",
    label: "Booking",
    render: (booking) => (
      <Link
        to={`/bookings/${booking.booking_id}`}
        className="font-medium text-brand-blue hover:underline"
      >
        #{booking.booking_id.slice(0, 8)}
      </Link>
    ),
  },
  {
    key: "service_name",
    label: "Service",
    render: (booking) => <span className="text-text-secondary">{booking.service_name}</span>,
  },
  {
    key: "scheduled_date",
    label: "Scheduled",
    render: (booking) => formatDate(booking.scheduled_date),
    hideOnMobile: true,
  },
  {
    key: "net_earnings",
    label: "Net",
    render: (booking) => <span className="font-medium text-text-primary">{formatMoney(booking.net_earnings)}</span>,
  },
];

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: string | number | null;
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0 text-sm">
      <span className="text-text-secondary">{label}</span>
      <span className="font-medium text-text-primary text-right">{value ?? "—"}</span>
    </div>
  );
}

export function PayoutDetailPage() {
  const { id } = useParams();
  const {
    payout,
    isLoading,
    error,
    actionLoading,
    actionError,
    release,
    hold,
    unhold,
  } = usePayoutDetail(id);

  const [holdReason, setHoldReason] = useState("");

  const handleRelease = async () => {
    if (!payout) return;
    const notes = window.prompt(`Release ${payout.cleaner.full_name}'s payout? Optional notes:`);
    if (notes === null) return;
    await release(notes.trim() || undefined);
  };

  const handleHold = async () => {
    const reason = window.prompt(`Reason for holding ${payout?.cleaner.full_name ?? "this payout"}:`);
    if (reason === null) return;
    if (!reason.trim()) {
      setHoldReason("A hold reason is required.");
      return;
    }
    setHoldReason("");
    await hold(reason.trim());
  };

  const handleUnhold = async () => {
    if (!payout) return;
    if (!window.confirm(`Move ${payout.cleaner.full_name}'s payout back to pending?`)) return;
    await unhold();
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center gap-2 py-20 text-text-secondary">
        <Loader2 size={18} className="animate-spin" />
        Loading payout details...
      </div>
    );
  }

  if (error || !payout) {
    return (
      <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-danger">
        <AlertCircle size={16} className="shrink-0" />
        {error ?? "Payout not found."}
      </div>
    );
  }

  const statusTone = STATUS_TONE[payout.status] ?? "gray";
  const statusLabel = STATUS_LABEL[payout.status] ?? payout.status;
  const canRelease = payout.status === "pending" || payout.status === "held";
  const canHold = payout.status === "pending";
  const canUnhold = payout.status === "held";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <Link
            to="/payouts"
            className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-text-primary"
          >
            <ArrowLeft size={16} />
            Back to payouts
          </Link>
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-wide text-text-muted">Payout details</p>
            <h1 className="text-2xl font-semibold text-text-primary">{payout.cleaner.full_name}</h1>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {canHold && (
            <button
              type="button"
              onClick={handleHold}
              disabled={!!actionLoading}
              className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-semibold text-warning hover:bg-amber-100 disabled:opacity-50"
            >
              {actionLoading === "hold" ? <Loader2 size={14} className="animate-spin" /> : "Hold"}
            </button>
          )}
          {canUnhold && (
            <button
              type="button"
              onClick={handleUnhold}
              disabled={!!actionLoading}
              className="rounded-lg border border-border bg-slate-50 px-4 py-2 text-sm font-semibold text-text-secondary hover:bg-slate-100 disabled:opacity-50"
            >
              {actionLoading === "unhold" ? <Loader2 size={14} className="animate-spin" /> : "Unhold"}
            </button>
          )}
          {canRelease && (
            <button
              type="button"
              onClick={handleRelease}
              disabled={!!actionLoading}
              className="rounded-lg bg-emerald-50 px-4 py-2 text-sm font-semibold text-success hover:bg-emerald-100 disabled:opacity-50"
            >
              {actionLoading === "release" ? <Loader2 size={14} className="animate-spin" /> : "Release"}
            </button>
          )}
        </div>
      </div>

      {actionError && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-danger">
          {actionError}
        </div>
      )}
      {holdReason && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-danger">
          {holdReason}
        </div>
      )}

      <div className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
        <div className="space-y-5">
          <div className="rounded-xl bg-surface border border-border p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                  Summary
                </p>
                <p className="mt-2 text-3xl font-bold text-text-primary">
                  {formatMoney(payout.net_amount)}
                </p>
                <p className="mt-1 text-sm text-text-secondary">
                  {formatPeriod(payout.period_start, payout.period_end)}
                </p>
              </div>
              <StatusBadge label={statusLabel} tone={statusTone} />
            </div>

            <div className="mt-6 divide-y divide-border border-t border-border">
              <DetailRow label="Payout ID" value={payout.id} />
              <DetailRow label="Cleaner" value={payout.cleaner.full_name} />
              <DetailRow label="Email" value={payout.cleaner.email} />
              <DetailRow label="Source" value={SOURCE_LABEL[payout.source] ?? payout.source} />
              <DetailRow
                label="Bookings"
                value={`${payout.booking_count} total`}
              />
              <DetailRow label="Gross" value={formatMoney(payout.amount)} />
              <DetailRow
                label="Commission"
                value={formatMoney(payout.amount - payout.net_amount)}
              />
              <DetailRow label="Created" value={formatDateTime(payout.created_at)} />
              <DetailRow
                label="Paid"
                value={payout.paid_at ? formatDateTime(payout.paid_at) : "—"}
              />
              {payout.hold_reason ? (
                <DetailRow label="Hold reason" value={payout.hold_reason} />
              ) : null}
            </div>
          </div>

          <div className="rounded-xl bg-surface border border-border p-5">
            <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
              <h2 className="text-lg font-semibold text-text-primary">Bookings</h2>
              <span className="text-sm text-text-secondary">
                {payout.bookings.length} booking{payout.bookings.length === 1 ? "" : "s"}
              </span>
            </div>
            <div className="mt-4">
              <ResponsiveTable
                columns={bookingColumns}
                data={payout.bookings}
                keyExtractor={(item) => item.booking_id}
                emptyMessage="No bookings attached to this payout"
              />
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-xl bg-surface border border-border p-5">
            <h2 className="mb-4 text-lg font-semibold text-text-primary">Bank details</h2>
            <div className="space-y-3 text-sm text-text-secondary">
              <DetailRow
                label="Bank"
                value={String(payout.bank_detail_snapshot.bank_name ?? "—")}
              />
              <DetailRow
                label="Account holder"
                value={String(payout.bank_detail_snapshot.account_name ?? "—")}
              />
              <DetailRow
                label="Account number"
                value={String(payout.bank_detail_snapshot.account_number ?? "—")}
              />
              <DetailRow
                label="Bank code"
                value={String(payout.bank_detail_snapshot.bank_code ?? "—")}
              />
            </div>
            <Link
              to={`/cleaners/${payout.cleaner.id}`}
              className="mt-4 block rounded-lg border border-border px-4 py-2 text-center text-sm font-semibold text-text-secondary hover:bg-surface-muted"
            >
              View cleaner profile
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
