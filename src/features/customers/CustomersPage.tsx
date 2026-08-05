import clsx from "clsx";
import { Link } from "react-router-dom";
import { Search, Download, Loader2, AlertCircle } from "lucide-react";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";
import { useCustomersList } from "./useCustomersList";
import type { AdminCustomer } from "./customersApi";

const FILTERS = ["All", "Active", "Suspended"] as const;

function formatMoney(amountInMinorUnits: number) {
  return `€${(amountInMinorUnits )}`;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
  });
}

function statusFor(c: AdminCustomer): { label: string; tone: StatusTone } {
  return c.is_active
    ? { label: "Active", tone: "green" }
    : { label: "Suspended", tone: "red" };
}

export function CustomersPage() {
  const {
    customers,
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
  } = useCustomersList();

  const activeCount = customers.filter((c) => c.is_active).length;
  const suspendedCount = customers.filter((c) => !c.is_active).length;

  const SUMMARY = [
    { label: "TOTAL", value: total.toLocaleString() },
    { label: "ACTIVE (PAGE)", value: activeCount.toString() },
    { label: "SUSPENDED (PAGE)", value: suspendedCount.toString() },
    {
      label: "SUSPENDED",
      value: suspendedCount.toString(),
      valueTone: suspendedCount > 0 ? "text-danger" : undefined,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">All Customers</h2>
          <p className="mt-1 text-sm text-text-secondary">
            {total.toLocaleString()} registered customers
          </p>
        </div>
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
        >
          <Download size={16} />
          Export
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SUMMARY.map((s) => (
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
        <div className="flex flex-wrap items-center gap-3 p-5 pb-4">
          <h3 className="font-semibold text-text-primary mr-2">
            Customer Accounts
          </h3>

          <div className="relative flex-1 min-w-[220px] max-w-xs">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setPage(1);
                setSearch(e.target.value);
              }}
              placeholder="Search name, email, phone..."
              className="w-full rounded-lg border border-border bg-surface px-9 py-2 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            />
          </div>

          <div className="flex items-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setPage(1);
                  setStatusFilter(f);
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

        {error && (
          <div className="mx-5 mb-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-danger">
            <AlertCircle size={16} className="shrink-0" />
            {error}
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-t border-border text-left text-[11px] uppercase tracking-wide text-text-muted">
                <th className="px-5 py-2 font-semibold">Customer</th>
                <th className="px-5 py-2 font-semibold">Email</th>
                <th className="px-5 py-2 font-semibold">Phone</th>
                <th className="px-5 py-2 font-semibold">Joined</th>
                <th className="px-5 py-2 font-semibold">Bookings</th>
                <th className="px-5 py-2 font-semibold">Total Spent</th>
                <th className="px-5 py-2 font-semibold">Status</th>
                <th className="px-5 py-2 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={8} className="px-5 py-10">
                    <div className="flex items-center justify-center gap-2 text-text-secondary">
                      <Loader2 size={16} className="animate-spin" />
                      Loading customers...
                    </div>
                  </td>
                </tr>
              ) : customers.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-5 py-10 text-center text-text-secondary"
                  >
                    No customers found.
                  </td>
                </tr>
              ) : (
                customers.map((c) => {
                  const status = statusFor(c);
                  return (
                    <tr key={c.id} className="border-t border-border">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2 font-medium text-text-primary">
                          {c.full_name}
                        </div>
                      </td>
                      <td className="px-5 py-3 text-text-secondary">
                        {c.email}
                      </td>
                      <td className="px-5 py-3 text-text-secondary">
                        {c.phone || "—"}
                      </td>
                      <td className="px-5 py-3 text-text-secondary">
                        {formatDate(c.created_at)}
                      </td>
                      <td className="px-5 py-3 text-text-secondary">
                        {c.total_bookings_count}
                      </td>
                      <td className="px-5 py-3 font-medium text-text-primary">
                        {formatMoney(c.total_spent)}
                      </td>
                      <td className="px-5 py-3">
                        <StatusBadge label={status.label} tone={status.tone} />
                      </td>
                      <td className="px-5 py-3">
                        {c.is_active ? (
                          <Link
                            to={`/customers/${c.id}`}
                            className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-text-secondary hover:bg-surface-muted"
                          >
                            View
                          </Link>
                        ) : (
                          <Link
                            to={`/customers/${c.id}/actions`}
                            className="rounded-lg bg-danger px-3 py-1.5 text-xs font-semibold text-white hover:bg-danger/90"
                          >
                            Review
                          </Link>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 p-5 pt-4 border-t border-border">
          <p className="text-sm text-text-secondary">
            {total === 0
              ? "Showing 0 customers"
              : `Showing ${(page - 1) * 20 + 1}–${Math.min(
                  page * 20,
                  total,
                )} of ${total.toLocaleString()} customers`}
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
              .filter(
                (p) =>
                  p === 1 ||
                  p === totalPages ||
                  Math.abs(p - page) <= 1,
              )
              .reduce<number[]>((acc, p) => {
                if (acc.length && p - acc[acc.length - 1] > 1) acc.push(-1);
                acc.push(p);
                return acc;
              }, [])
              .map((p, idx) =>
                p === -1 ? (
                  <span
                    key={`ellipsis-${idx}`}
                    className="px-1 border border-border text-text-muted"
                  >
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