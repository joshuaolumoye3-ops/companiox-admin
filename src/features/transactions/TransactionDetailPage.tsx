import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ChevronLeft,
  Wallet,
  Lock,
  Undo2,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";
import { useTransactionDetail } from "./useTransactionDetail";

function formatMoney(amountInMinorUnits: number) {
  return `€${(amountInMinorUnits )}`;
}

function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const PAYMENT_STATUS_TONE: Record<string, StatusTone> = {
  pending: "amber",
  held: "amber",
  captured: "green",
  failed: "red",
  refunded: "gray",
};

const PAYMENT_STATUS_LABEL: Record<string, string> = {
  pending: "Pending",
  held: "Payment Held",
  captured: "Paid",
  failed: "Failed",
  refunded: "Refunded",
};

export function TransactionDetailPage() {
  const { id } = useParams();
  const {
    transaction,
    isLoading,
    error,
    release,
    releasing,
    releaseError,
    hold,
    holding,
    holdError,
    refund,
    refunding,
    refundError,
  } = useTransactionDetail(id);

  const [holdReasonOpen, setHoldReasonOpen] = useState(false);
  const [holdReason, setHoldReason] = useState("");

  const [refundOpen, setRefundOpen] = useState(false);
  const [refundAmount, setRefundAmount] = useState("");
  const [refundReason, setRefundReason] = useState("");

  if (isLoading) {
    return (
      <div className="flex items-center justify-center gap-2 py-20 text-text-secondary">
        <Loader2 size={18} className="animate-spin" />
        Loading transaction...
      </div>
    );
  }

  if (error || !transaction) {
    return (
      <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-danger">
        <AlertCircle size={16} className="shrink-0" />
        {error ?? "Transaction not found."}
      </div>
    );
  }

  const { payment, booking, client, earnings, refunds } = transaction;
  const statusTone = PAYMENT_STATUS_TONE[payment.status] ?? "gray";
  const statusLabel = PAYMENT_STATUS_LABEL[payment.status] ?? payment.status;

  const canRelease =
    payment.status === "captured" && !payment.held_for_payout && !payment.payout_id;
  const canHold =
    payment.status === "captured" && !payment.held_for_payout && !payment.payout_id;
  const canRefund = payment.status === "captured" || payment.status === "held";
  const refundableAmountMinor = Number(payment.refundable_amount ?? payment.amount ?? 0);

  const handleHoldSubmit = async () => {
    if (!holdReason.trim()) return;
    await hold(holdReason.trim());
    setHoldReason("");
    setHoldReasonOpen(false);
  };

  const handleRefundSubmit = async () => {
    const amountMajor = parseFloat(refundAmount);
    if (!amountMajor || amountMajor <= 0 || !refundReason.trim()) return;
    await refund(Math.round(amountMajor * 100), refundReason.trim());
    setRefundAmount("");
    setRefundReason("");
    setRefundOpen(false);
  };

  // Temporary no-op references to prevent TS unused errors while Admin Actions are commented out.
  // Remove this block when you uncomment the Admin Actions section.
  if (false) {
    void Wallet;
    void Lock;
    void Undo2;
    void release;
    void releasing;
    void releaseError;
    void hold;
    void holding;
    void holdError;
    void refund;
    void refunding;
    void refundError;
    void holdReasonOpen;
    void holdReason;
    void refundOpen;
    void refundAmount;
    void refundReason;
    void canRelease;
    void canHold;
    void canRefund;
    void refundableAmountMinor;
    void handleHoldSubmit;
    void handleRefundSubmit;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm">
          <Link
            to="/transactions"
            className="flex items-center gap-1 text-text-secondary hover:text-text-primary"
          >
            <ChevronLeft size={16} />
            Transactions
          </Link>
          <span className="text-text-muted">/</span>
          <span className="font-mono font-semibold text-text-primary">
            {payment.id.slice(0, 8)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-5">
          <div className="rounded-xl bg-surface border border-border p-5">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <h3 className="font-semibold text-text-primary">
                Transaction Summary
              </h3>
              <StatusBadge label={statusLabel} tone={statusTone} />
            </div>

            <div className="mt-6 text-center">
              <p className="text-xs uppercase tracking-wide text-text-muted">
                Total Amount
              </p>
              <p className="mt-1 text-4xl font-bold text-text-primary">
                {formatMoney(payment.amount)}
              </p>
              <p className="mt-1 text-sm text-text-muted">
                {formatDateTime(payment.created_at)}
              </p>
            </div>

            <dl className="mt-6 divide-y divide-border border-t border-border">
              <Row label="Transaction ID" value={payment.id} mono />
              <Row label="Provider" value={payment.provider} />
              <Row
                label="Provider Reference"
                value={payment.provider_reference ?? "—"}
              />
              {payment.payout_hold_reason && (
                <Row label="Hold Reason" value={payment.payout_hold_reason} />
              )}
              <RowLink
                label="Booking Reference"
                value={`#${booking.id.slice(0, 8)}`}
                to={`/bookings/${booking.id}`}
              />
            </dl>
          </div>

          <div className="rounded-xl bg-surface border border-border p-5">
            <h3 className="mb-4 border-b border-border pb-4 font-semibold text-text-primary">
              Fund Distribution
            </h3>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between rounded-lg bg-surface-muted px-4 py-3 text-sm">
                <span className="text-text-secondary">Client paid</span>
                <span className="font-semibold text-text-primary">
                  {formatMoney(earnings.gross)}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-emerald-50 px-4 py-3 text-sm">
                <span className="text-text-secondary">Commission</span>
                <span className="font-semibold text-success">
                  {formatMoney(earnings.commission)}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-sky-50 px-4 py-3 text-sm">
                <span className="text-text-secondary">
                  Cleaner payout {payment.held_for_payout ? "(held)" : ""}
                </span>
                <span className="font-semibold text-brand-blue">
                  {formatMoney(earnings.net)}
                </span>
              </div>
            </div>
          </div>

          {refunds.length > 0 && (
            <div className="rounded-xl bg-surface border border-border p-5">
              <h3 className="mb-4 border-b border-border pb-4 font-semibold text-text-primary">
                Refund History
              </h3>
              <div className="space-y-2.5">
                {refunds.map((r) => (
                  <div
                    key={r.id}
                    className="flex items-center justify-between rounded-lg bg-red-50 px-4 py-3 text-sm"
                  >
                    <div>
                      <p className="font-medium text-text-primary">
                        {formatMoney(r.amount)}
                      </p>
                      <p className="text-text-secondary">{r.reason}</p>
                    </div>
                    <div className="text-right">
                      <StatusBadge label={r.status} tone="red" />
                      <p className="mt-1 text-xs text-text-muted">
                        {formatDateTime(r.created_at)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-5">
          <div className="rounded-xl bg-surface border border-border p-5">
            <h3 className="mb-4 border-b border-border pb-4 font-semibold text-text-primary">
              Client
            </h3>
            <dl className="divide-y divide-border text-sm">
              <div className="flex items-center justify-between py-2.5 first:pt-0">
                <span className="text-text-secondary">Name</span>
                <span className="font-medium text-text-primary">
                  {client.full_name}
                </span>
              </div>
              <div className="flex items-center justify-between py-2.5 last:pb-0">
                <span className="text-text-secondary">Email</span>
                <span className="font-medium text-text-primary">
                  {client.email}
                </span>
              </div>
            </dl>
            <Link
              to={`/customers/${payment.client_id}`}
              className="mt-4 block rounded-lg border border-border py-2 text-center text-sm font-semibold text-text-secondary hover:bg-surface-muted"
            >
              View Customer
            </Link>
          </div>

          <div className="rounded-xl bg-surface border border-border p-5">
            <h3 className="mb-4 border-b border-border pb-4 font-semibold text-text-primary">
              Booking
            </h3>
            <dl className="divide-y divide-border text-sm">
              <div className="flex items-center justify-between py-2.5 first:pt-0">
                <span className="text-text-secondary">Status</span>
                <span className="font-medium text-text-primary">
                  {booking.status}
                </span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-text-secondary">Scheduled</span>
                <span className="font-medium text-text-primary">
                  {new Date(booking.scheduled_date).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
              <div className="flex items-center justify-between py-2.5 last:pb-0">
                <span className="text-text-secondary">Total Price</span>
                <span className="font-medium text-text-primary">
                  {formatMoney(booking.total_price)}
                </span>
              </div>
            </dl>
            <Link
              to={`/bookings/${booking.id}`}
              className="mt-4 block rounded-lg border border-border py-2 text-center text-sm font-semibold text-text-secondary hover:bg-surface-muted"
            >
              View Booking
            </Link>
          </div>

          {/*
          <div className="rounded-xl bg-surface border border-border p-5">
            <h3 className="mb-4 border-b border-border pb-4 font-semibold text-text-primary">
              Admin Actions
            </h3>

            {releaseError && (
              <div className="mb-3 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-danger">
                <AlertCircle size={14} className="shrink-0" />
                {releaseError}
              </div>
            )}
            {holdError && (
              <div className="mb-3 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-danger">
                <AlertCircle size={14} className="shrink-0" />
                {holdError}
              </div>
            )}
            {refundError && (
              <div className="mb-3 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-danger">
                <AlertCircle size={14} className="shrink-0" />
                {refundError}
              </div>
            )}

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={release}
                disabled={!canRelease || releasing}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-50 py-2.5 text-sm font-semibold text-success hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {releasing ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <Wallet size={15} />
                )}
                Release Payout Now
              </button>

              {!holdReasonOpen ? (
                <button
                  type="button"
                  onClick={() => setHoldReasonOpen(true)}
                  disabled={!canHold}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-amber-50 py-2.5 text-sm font-semibold text-warning hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Lock size={15} />
                  Hold Payout
                </button>
              ) : (
                <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                    Hold Reason
                  </label>
                  <input
                    type="text"
                    value={holdReason}
                    onChange={(e) => setHoldReason(e.target.value)}
                    placeholder="Reason for holding payout..."
                    className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                  />
                  <div className="mt-2 flex gap-2">
                    <button
                      type="button"
                      onClick={handleHoldSubmit}
                      disabled={!holdReason.trim() || holding}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-warning py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {holding && <Loader2 size={14} className="animate-spin" />}
                      Confirm Hold
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setHoldReasonOpen(false);
                        setHoldReason("");
                      }}
                      className="rounded-lg border border-border px-3 py-2 text-sm font-medium text-text-secondary hover:bg-surface"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {!refundOpen ? (
                <button
                  type="button"
                  onClick={() => {
                    setRefundOpen(true);
                    setRefundAmount((refundableAmountMinor / 100).toFixed(2));
                  }}
                  disabled={!canRefund || refundableAmountMinor <= 0}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-50 py-2.5 text-sm font-semibold text-danger hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Undo2 size={15} />
                  Issue Refund
                </button>
              ) : (
                <div className="rounded-lg border border-red-200 bg-red-50 p-3">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                    Refund Amount (€)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max={refundableAmountMinor / 100}
                    value={refundAmount}
                    onChange={(e) => setRefundAmount(e.target.value)}
                    className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                  />
                  <label className="mb-1.5 mt-3 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                    Reason
                  </label>
                  <input
                    type="text"
                    value={refundReason}
                    onChange={(e) => setRefundReason(e.target.value)}
                    placeholder="Reason for refund..."
                    className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                  />
                  <div className="mt-2 flex gap-2">
                    <button
                      type="button"
                      onClick={handleRefundSubmit}
                      disabled={
                        !refundAmount || !refundReason.trim() || refunding
                      }
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-danger py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {refunding && <Loader2 size={14} className="animate-spin" />}
                      Confirm Refund
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRefundOpen(false);
                        setRefundReason("");
                      }}
                      className="rounded-lg border border-border px-3 py-2 text-sm font-medium text-text-secondary hover:bg-surface"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
          */}
        </div>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-3 text-sm">
      <span className="text-text-secondary">{label}</span>
      <span
        className={
          mono
            ? "font-mono text-xs text-text-primary"
            : "font-medium text-text-primary"
        }
      >
        {value}
      </span>
    </div>
  );
}

function RowLink({
  label,
  value,
  to,
}: {
  label: string;
  value: string;
  to: string;
}) {
  return (
    <div className="flex items-center justify-between py-3 text-sm">
      <span className="text-text-secondary">{label}</span>
      <Link to={to} className="font-medium text-brand-blue hover:underline">
        {value}
      </Link>
    </div>
  );
}