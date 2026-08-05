import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { MessageSquare, Loader2 } from "lucide-react";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";
import { usePageHeaderStore } from "@/store/pageHeaderStore";
import { useBookingDetail } from "./useBookingDetail";

const STATUS_TONE: Record<string, StatusTone> = {
  COMPLETED: "green",
  MATCHING: "amber",
  PAYMENT_HELD: "amber",
  IN_PROGRESS: "blue",
  CONFIRMED: "blue",
  CANCELLED: "gray",
  DISPUTED: "red",
};

function formatCurrency(amount: number) {
  return `₦${amount.toLocaleString()}`;
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatDateTime(dateStr: string) {
  return new Date(dateStr).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function BookingDetailPage() {
  const { id } = useParams();
  const setPageHeader = usePageHeaderStore((s) => s.setPageHeader);
  const clearPageHeader = usePageHeaderStore((s) => s.clearPageHeader);
  const { booking: data, isLoading, error } = useBookingDetail(id);

  useEffect(() => {
    if (!data) return;
    setPageHeader(
      [{ label: "Bookings", to: "/bookings" }, { label: `#${id?.slice(0, 8)}` }],
      {
        label: data.booking.status,
        tone: STATUS_TONE[data.booking.status] ?? "gray",
      },
    );
    return () => clearPageHeader();
  }, [data, id, setPageHeader, clearPageHeader]);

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

  if (!data) return null;

  const { booking, client, cleaner, payment, service, address, refunds, status_logs } = data;

  const commissionRate = 0.2;
  const commission = Math.round(booking.total_price * commissionRate);
  const cleanerPayout = booking.total_price - commission;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">
            Booking #{booking.id.slice(0, 8)}
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Created {formatDateTime(booking.created_at)}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to={`/bookings/${booking.id}/override`}
            className="rounded-lg bg-amber-50 px-4 py-2 text-sm font-semibold text-warning hover:bg-amber-100"
          >
            Override Status
          </Link>
          <Link
            to={`/bookings/${booking.id}/dispute`}
            className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-danger hover:bg-red-100"
          >
            Flag Dispute
          </Link>
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
          >
            <MessageSquare size={15} />
            Message Parties
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[2fr_1fr]">
        {/* Left column */}
        <div className="space-y-5">
          <div className="rounded-xl bg-surface border border-border">
            <h3 className="border-b border-border p-5 pb-4 font-semibold text-text-primary">
              Booking Details
            </h3>
            <dl className="divide-y divide-border px-5">
              <Row label="Service" value={service?.name ?? "—"} />
              <Row
                label="Date & Time"
                value={`${formatDate(booking.scheduled_date)} · ${booking.scheduled_time}`}
              />
              <Row
                label="Address"
                value={
                  address
                    ? `${address.address_line1}${address.address_line2 ? ", " + address.address_line2 : ""}, ${address.city}, ${address.state}`
                    : "—"
                }
              />
              <Row label="Frequency" value={booking.frequency.replace("_", " ")} last />
            </dl>
          </div>

          <div className="rounded-xl bg-surface border border-border">
            <h3 className="border-b border-border p-5 pb-4 font-semibold text-text-primary">
              Payment Breakdown
            </h3>
            <dl className="divide-y divide-border px-5">
              <Row label="Base Price" value={formatCurrency(booking.base_price)} />
              <Row label="Extras" value={formatCurrency(booking.extras_total)} />
              {booking.promo_discount > 0 && (
                <Row
                  label="Promo Discount"
                  value={`-${formatCurrency(booking.promo_discount)}`}
                />
              )}
              <Row
                label="Total Charged"
                value={formatCurrency(booking.total_price)}
                valueClass="font-bold text-text-primary"
              />
              <Row
                label="Platform Commission (20%)"
                value={formatCurrency(commission)}
                valueClass="font-medium text-success"
              />
              <Row label="Cleaner Payout" value={formatCurrency(cleanerPayout)} />
              {payment && (
                <>
                  <div className="flex items-center justify-between py-3 text-sm">
                    <span className="text-text-secondary">Payment Status</span>
                    <StatusBadge
                      label={payment.status}
                      tone={payment.status === "held" ? "amber" : "green"}
                    />
                  </div>
                  <Row
                    label="Payment ID"
                    value={payment.id}
                    valueClass="font-mono text-xs text-text-secondary"
                  />
                </>
              )}
              {refunds.length > 0 && (
                <Row
                  label="Refunded"
                  value={formatCurrency(
                    refunds.reduce((sum, r) => sum + r.amount, 0),
                  )}
                  valueClass="font-medium text-danger"
                  last
                />
              )}
            </dl>
          </div>

          {status_logs.length > 0 && (
            <div className="rounded-xl bg-surface border border-border p-5">
              <h3 className="mb-4 font-semibold text-text-primary">Timeline</h3>
              <div className="space-y-4">
                {status_logs.map((log, i) => (
                  <div key={log.id} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <span className="h-2.5 w-2.5 rounded-full bg-success" />
                      {i < status_logs.length - 1 && (
                        <span className="mt-1 w-px flex-1 bg-border" />
                      )}
                    </div>
                    <div className="pb-1">
                      <p className="text-sm font-medium text-text-primary">
                        {log.from_status} → {log.to_status}
                      </p>
                      <p className="text-xs text-text-muted">
                        {formatDateTime(log.created_at)} · {log.actor}
                        {log.reason ? ` · ${log.reason}` : ""}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right column */}
        <div className="space-y-5">
          <div className="overflow-hidden rounded-xl border border-border">
            <div className="bg-brand-blue p-5 text-white">
              <p className="font-semibold leading-tight">{client.full_name}</p>
              <p className="text-xs text-white/60">{client.email}</p>
              <div className="mt-3 flex items-center gap-2">
                <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-medium">
                  Customer
                </span>
                {!client.is_active && (
                  <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-medium">
                    Inactive
                  </span>
                )}
              </div>
            </div>
            <div className="bg-surface p-5">
              <dl className="divide-y divide-border text-sm">
                <div className="flex items-center justify-between py-3">
                  <span className="text-text-secondary">Phone</span>
                  <span className="font-medium text-text-primary">
                    {client.phone || "—"}
                  </span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-text-secondary">Email Verified</span>
                  <span className="font-medium text-text-primary">
                    {client.email_verified ? "Yes" : "No"}
                  </span>
                </div>
              </dl>
              <div className="mt-4 flex gap-2">
                <Link
                  to={`/customers/${client.id}`}
                  className="flex-1 rounded-lg border border-border py-2 text-center text-sm font-semibold text-text-primary hover:bg-surface-muted"
                >
                  View Profile
                </Link>
                <button
                  type="button"
                  className="flex-1 rounded-lg bg-brand-blue py-2 text-sm font-semibold text-white hover:bg-brand-blue-dark"
                >
                  Message
                </button>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-border">
            <div className="bg-brand-green p-5 text-white">
              <p className="font-semibold leading-tight">
                {cleaner?.full_name ?? "Unassigned"}
              </p>
              <p className="text-xs text-white/60">{cleaner?.email ?? "—"}</p>
            </div>
            <div className="bg-surface p-5">
              {cleaner ? (
                <>
                  <dl className="divide-y divide-border text-sm">
                    <div className="flex items-center justify-between py-3">
                      <span className="text-text-secondary">Phone</span>
                      <span className="font-medium text-text-primary">
                        {cleaner.phone || "—"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-3">
                      <span className="text-text-secondary">Payout (this job)</span>
                      <span className="font-medium text-text-primary">
                        {formatCurrency(cleanerPayout)}
                      </span>
                    </div>
                  </dl>
                  <div className="mt-4 flex gap-2">
                    <Link
                      to={`/cleaners/${cleaner.id}`}
                      className="flex-1 rounded-lg border border-border py-2 text-center text-sm font-semibold text-text-primary hover:bg-surface-muted"
                    >
                      View Profile
                    </Link>
                    <button
                      type="button"
                      className="flex-1 rounded-lg bg-brand-blue py-2 text-sm font-semibold text-white hover:bg-brand-blue-dark"
                    >
                      Message
                    </button>
                  </div>
                </>
              ) : (
                <p className="text-sm text-text-muted">
                  No cleaner assigned yet — booking is still matching.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  valueClass,
  last,
}: {
  label: string;
  value: string;
  valueClass?: string;
  last?: boolean;
}) {
  return (
    <div className={`flex items-center justify-between py-3 text-sm ${last ? "" : ""}`}>
      <span className="text-text-secondary">{label}</span>
      <span className={valueClass ?? "font-medium text-text-primary"}>{value}</span>
    </div>
  );
}