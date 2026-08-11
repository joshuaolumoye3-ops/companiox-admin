import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ChevronLeft,
  MessageSquare,
  AlertTriangle,
  ClipboardList,
  Wallet,
  Star,
  Loader2,
  AlertCircle,
  MapPin,
  CreditCard,
} from "lucide-react";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";
import { fetchAdminCustomerById, type CustomerDetail } from "./customersApi";

function formatMoney(amountInMinorUnits: number) {
  return `€${(amountInMinorUnits)}`;
}

function formatDate(iso?: string | null) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatDateTime(iso?: string | null) {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function bookingStatusTone(status: string): StatusTone {
  const s = status.toLowerCase();
  if (s.includes("progress")) return "blue";
  if (s.includes("complete")) return "green";
  if (s.includes("cancel")) return "gray";
  if (s.includes("dispute")) return "amber";
  return "gray";
}

export function CustomerDetailPage() {
  const { id } = useParams();
  const [customer, setCustomer] = useState<CustomerDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    setIsLoading(true);
    setError(null);
    fetchAdminCustomerById(id)
      .then((data) => {
        if (!cancelled) setCustomer(data);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err?.response?.data?.message ?? "Failed to load customer.",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center gap-2 py-20 text-text-secondary">
        <Loader2 size={18} className="animate-spin" />
        Loading customer...
      </div>
    );
  }

  if (error || !customer) {
    return (
      <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-danger">
        <AlertCircle size={16} className="shrink-0" />
        {error ?? "Customer not found."}
      </div>
    );
  }

  const status = customer.is_active
    ? { label: "Active", tone: "green" as StatusTone }
    : { label: "Suspended", tone: "red" as StatusTone };

  const visibleBookings = customer.booking_history?.slice(0, 4) ?? [];
  const addressCount = customer.addresses?.length ?? 0;
  const paymentMethodCount = customer.payment_methods?.length ?? 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm">
          <Link
            to="/customers"
            className="flex items-center gap-1 text-text-secondary hover:text-text-primary"
          >
            <ChevronLeft size={16} />
            Customers
          </Link>
          <span className="text-text-muted">/</span>
          <span className="font-semibold text-text-primary">
            {customer.full_name}
          </span>
          <StatusBadge label={status.label} tone={status.tone} />
        </div>

        <div className="flex items-center gap-3">
          {/* <Link
            to={`/customers/${customer.id}/actions`}
            className="flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
          >
            <MessageSquare size={15} />
            Message
          </Link> */}
          {customer.is_active && (
            <Link
              to={`/customers/${customer.id}/actions`}
              className="flex items-center gap-2 rounded-lg bg-amber-50 px-4 py-2 text-sm font-semibold text-warning hover:bg-amber-100"
            >
              <AlertTriangle size={15} />
              Suspend
            </Link>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-surface border border-border p-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-50">
                <ClipboardList size={18} className="text-brand-blue" />
              </div>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-text-muted">
                Total Bookings
              </p>
              <p className="mt-1 text-2xl font-bold text-text-primary">
                {customer.total_bookings_count}
              </p>
            </div>
            <div className="rounded-xl bg-surface border border-border p-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50">
                <Wallet size={18} className="text-warning" />
              </div>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-text-muted">
                Total Spent
              </p>
              <p className="mt-1 text-2xl font-bold text-text-primary">
                {formatMoney(customer.total_spent)}
              </p>
            </div>
            <div className="rounded-xl bg-surface border border-border p-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-yellow-50">
                <Star size={18} className="text-yellow-500" />
              </div>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-text-muted">
                Avg Review Given
              </p>
              <p className="mt-1 text-2xl font-bold text-text-primary">
                {customer.average_review_given?.toFixed(1) ?? "—"}
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-surface border border-border">
            <div className="flex items-center gap-2 border-b border-border p-5 pb-4">
              <h3 className="font-semibold text-text-primary">
                Booking History
              </h3>
              <span className="rounded-full bg-surface-muted px-2 py-0.5 text-xs font-medium text-text-secondary">
                {customer.total_bookings_count} bookings
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-[11px] uppercase tracking-wide text-text-muted">
                    <th className="px-5 py-2 font-semibold">ID</th>
                    <th className="px-5 py-2 font-semibold">Service</th>
                    <th className="px-5 py-2 font-semibold">Date</th>
                    <th className="px-5 py-2 font-semibold">Cleaner</th>
                    <th className="px-5 py-2 font-semibold">Amount</th>
                    <th className="px-5 py-2 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleBookings.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-5 py-8 text-center text-text-secondary"
                      >
                        No bookings yet.
                      </td>
                    </tr>
                  ) : (
                    visibleBookings.map((b) => (
                      <tr key={b.id} className="border-t border-border">
                        <td className="px-5 py-3 font-medium">
                          <Link
                            to={`/bookings/${b.id}`}
                            className="text-brand-blue hover:underline"
                          >
                            #{b.id.slice(0, 8)}
                          </Link>
                        </td>
                        <td className="px-5 py-3 text-text-secondary">
                          {b.service_name}
                        </td>
                        <td className="px-5 py-3 text-text-secondary">
                          {formatDate(b.scheduled_date)}
                        </td>
                        <td className="px-5 py-3 text-text-secondary">
                          {b.cleaner_name || "—"}
                        </td>
                        <td className="px-5 py-3 font-medium text-text-primary">
                          {formatMoney(b.total_price)}
                        </td>
                        <td className="px-5 py-3">
                          <StatusBadge
                            label={b.status}
                            tone={bookingStatusTone(b.status)}
                          />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            {customer.total_bookings_count > visibleBookings.length && (
              <div className="flex items-center justify-between p-5 pt-4 border-t border-border">
                <p className="text-sm text-text-secondary">
                  {visibleBookings.length} of {customer.total_bookings_count}{" "}
                  shown
                </p>
                <Link
                  to={`/customers/${customer.id}/bookings`}
                  className="rounded-lg border border-border px-3 py-1.5 text-sm font-medium text-text-secondary hover:bg-surface-muted"
                >
                  View All →
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-xl bg-surface border border-border overflow-hidden">
            <div className="bg-brand-navy text-white p-5">
              <div className="flex items-center gap-3">
                <div>
                  <p className="font-semibold leading-tight">
                    {customer.full_name}
                  </p>
                  <p className="text-xs text-white/60">{customer.email}</p>
                </div>
              </div>
              <div className="mt-3">
                <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-medium">
                  Customer ID: #{customer.id.slice(0, 8).toUpperCase()}
                </span>
              </div>
            </div>

            <div className="divide-y divide-border px-5 text-sm">
              <Row label="Phone" value={customer.phone || "—"} />
              <Row label="Member Since" value={formatDate(customer.created_at)} />
              <RowBadge
                label="Account Status"
                value={customer.is_active ? "Active" : "Suspended"}
              />
              {customer.suspension_reason ? (
                <Row label="Suspension Reason" value={customer.suspension_reason} />
              ) : null}
              <Row
                label="Last Login"
                value={formatDateTime(customer.last_login_at)}
              />
              <Row
                label="Preferred Service"
                value={customer.preferred_service ?? "—"}
              />
              <Row
                label="Saved Addresses"
                value={
                  addressCount > 0
                    ? `${addressCount} address${addressCount === 1 ? "" : "es"}`
                    : "—"
                }
              />
              <Row
                label="Payment Methods"
                value={
                  paymentMethodCount > 0
                    ? `${paymentMethodCount} method${paymentMethodCount === 1 ? "" : "s"}`
                    : "—"
                }
              />
            </div>
          </div>

          <div className="rounded-xl bg-surface border border-border p-5">
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-text-secondary" />
              <h3 className="font-semibold text-text-primary">Addresses</h3>
            </div>
            {customer.addresses?.length ? (
              <div className="mt-3 space-y-2">
                {customer.addresses.slice(0, 3).map((address) => (
                  <div key={address.id} className="rounded-lg border border-border bg-surface-muted p-3 text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-text-primary">
                        {address.label || "Address"}
                      </span>
                      {address.is_default ? (
                        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-success">
                          Default
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-text-secondary">
                      {[address.address_line1, address.address_line2, address.city, address.state, address.postal_code, address.country]
                        .filter(Boolean)
                        .join(", ") || "No address details provided"}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-text-secondary">No addresses saved.</p>
            )}
          </div>

          <div className="rounded-xl bg-surface border border-border p-5">
            <div className="flex items-center gap-2">
              <CreditCard size={16} className="text-text-secondary" />
              <h3 className="font-semibold text-text-primary">Payment Methods</h3>
            </div>
            {customer.payment_methods?.length ? (
              <div className="mt-3 space-y-2">
                {customer.payment_methods.map((method) => (
                  <div key={method.id} className="flex items-center justify-between rounded-lg border border-border bg-surface-muted px-3 py-2 text-sm">
                    <div>
                      <p className="font-medium text-text-primary">
                        {method.provider || "Payment method"}
                      </p>
                      <p className="text-text-secondary">
                        {method.last4 ? `•••• ${method.last4}` : "No card details available"}
                      </p>
                    </div>
                    {method.is_default ? (
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-success">
                        Default
                      </span>
                    ) : null}
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-text-secondary">No payment methods saved.</p>
            )}
          </div>

          {/*<div className="rounded-xl bg-surface border border-border p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-text-primary">Admin Notes</h3>
              <button
                type="button"
                className="flex items-center gap-1 rounded-lg border border-border px-2.5 py-1 text-xs font-semibold text-text-secondary hover:bg-surface-muted"
              >
                <Plus size={13} />
                Add
              </button>
            </div>
            <p className="mt-3 text-sm text-text-muted">No admin notes yet.</p>
          </div>*/}
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string | null | undefined }) {
  return (
    <div className="flex items-center justify-between py-3">
      <span className="text-text-muted">{label}</span>
      <span className="font-medium text-text-primary">{value ?? "—"}</span>
    </div>
  );
}

function RowBadge({ label, value }: { label: string; value: string | null | undefined }) {
  const displayValue = value ?? "—";

  return (
    <div className="flex items-center justify-between py-3">
      <span className="text-text-muted">{label}</span>
      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-success">
        {displayValue}
      </span>
    </div>
  );
}