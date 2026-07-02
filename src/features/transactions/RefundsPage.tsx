import { useState } from "react";
import clsx from "clsx";

const FILTERS = ["All", "Pending", "Approved", "Rejected"] as const;

const SUMMARY = [
  { label: "PENDING REVIEW", value: "6", valueTone: "text-warning" },
  { label: "APPROVED (MTD)", value: "24", valueTone: "text-success" },
  {
    label: "TOTAL REFUNDED MTD",
    value: "€1,840",
    valueTone: "text-text-primary",
  },
  { label: "REJECTED", value: "3", valueTone: "text-danger" },
];

const REFUND_REQUESTS = [
  {
    date: "05 Jun",
    customer: "Anna L.",
    booking: "#KM-1282",
    reason: "Cancelled >24h",
    amount: "€220",
  },
  {
    date: "04 Jun",
    customer: "Marc D.",
    booking: "#KM-1281",
    reason: "Dispute: incomplete job",
    amount: "€59",
  },
  {
    date: "03 Jun",
    customer: "Peter S.",
    booking: "#KM-1279",
    reason: "Cancelled <24h",
    amount: "€75",
  },
];

export function RefundsPage() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof FILTERS)[number]>("All");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-text-primary">Refunds</h2>
        <p className="mt-1 text-sm text-text-secondary">
          Review and process customer refund requests
        </p>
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
            <p className={clsx("mt-2 text-2xl font-bold", s.valueTone)}>
              {s.value}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-surface border border-border">
        <div className="flex flex-wrap items-center justify-between gap-3 p-5 pb-4">
          <h3 className="font-semibold text-text-primary">Refund Requests</h3>
          <div className="flex items-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActiveFilter(f)}
                className={clsx(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  activeFilter === f
                    ? "bg-brand-blue text-white"
                    : "border border-border bg-surface text-text-secondary hover:bg-surface-muted",
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-t border-border text-left text-[11px] uppercase tracking-wide text-text-muted">
                <th className="px-5 py-2 font-semibold">Request Date</th>
                <th className="px-5 py-2 font-semibold">Customer</th>
                <th className="px-5 py-2 font-semibold">Booking</th>
                <th className="px-5 py-2 font-semibold">Reason</th>
                <th className="px-5 py-2 font-semibold">Requested</th>
                <th className="px-5 py-2 font-semibold" />
              </tr>
            </thead>
            <tbody>
              {REFUND_REQUESTS.map((r) => (
                <tr key={r.booking} className="border-t border-border">
                  <td className="px-5 py-3 text-text-secondary">{r.date}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2 font-medium text-text-primary">
                      {/* <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-sky text-xs">
                        🙂
                      </span> */}
                      {r.customer}
                    </div>
                  </td>
                  <td className="px-5 py-3 text-brand-blue">{r.booking}</td>
                  <td className="px-5 py-3 text-text-secondary">{r.reason}</td>
                  <td className="px-5 py-3 font-medium text-text-primary">
                    {r.amount}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button
                      type="button"
                      className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-text-secondary hover:bg-surface-muted"
                    >
                      Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
