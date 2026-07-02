import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { Search, Download, Plus } from "lucide-react";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";
import { usePageHeaderStore } from "@/store/pageHeaderStore";

const SUMMARY = [
  { label: "ALL TIME", value: "1,284" },
  { label: "THIS MONTH", value: "312", delta: "↑ 18%" },
  { label: "IN PROGRESS", value: "12", valueTone: "text-brand-blue" },
  { label: "DISPUTED", value: "4", valueTone: "text-danger" },
];

const FILTERS = [
  "All",
  "Confirmed",
  "In Progress",
  "Completed",
  "Disputed",
] as const;

type Booking = {
  id: string;
  customer: string;
  service: string;
  date: string;
  cleaner: string;
  amount: string;
  payment: string;
  paymentTone: StatusTone;
  status: string;
  statusTone: StatusTone;
};

const BOOKINGS: Booking[] = [
  {
    id: "#KM-1284",
    customer: "Sarah M.",
    service: "Apartment",
    date: "05 Jun · 10:00",
    cleaner: "Maria S.",
    amount: "€109",
    payment: "Paid",
    paymentTone: "green",
    status: "In Progress",
    statusTone: "blue",
  },
  {
    id: "#KM-1283",
    customer: "Tom K.",
    service: "Office",
    date: "05 Jun · 09:00",
    cleaner: "Klaus W.",
    amount: "€149",
    payment: "Paid",
    paymentTone: "green",
    status: "Completed",
    statusTone: "green",
  },
  {
    id: "#KM-1282",
    customer: "Anna L.",
    service: "End-of-Tenancy",
    date: "05 Jun · 08:00",
    cleaner: "Eva B.",
    amount: "€220",
    payment: "Pending",
    paymentTone: "amber",
    status: "Awaiting Pay.",
    statusTone: "amber",
  },
  {
    id: "#KM-1281",
    customer: "Marc D.",
    service: "Windows",
    date: "04 Jun · 14:00",
    cleaner: "Hans P.",
    amount: "€59",
    payment: "Disputed",
    paymentTone: "red",
    status: "Disputed",
    statusTone: "red",
  },
  {
    id: "#KM-1280",
    customer: "Lisa R.",
    service: "Apartment",
    date: "04 Jun · 10:00",
    cleaner: "Maria S.",
    amount: "€89",
    payment: "Paid",
    paymentTone: "green",
    status: "Completed",
    statusTone: "green",
  },
  {
    id: "#KM-1279",
    customer: "Peter S.",
    service: "Carpet",
    date: "03 Jun · 13:00",
    cleaner: "Klaus W.",
    amount: "€75",
    payment: "Paid",
    paymentTone: "green",
    status: "Cancelled",
    statusTone: "gray",
  },
];

export function BookingsListPage() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof FILTERS)[number]>("All");
  const [search, setSearch] = useState("");
  const clearPageHeader = usePageHeaderStore((s) => s.clearPageHeader);

  useEffect(() => {
    clearPageHeader();
  }, [clearPageHeader]);

  const filtered = BOOKINGS.filter((b) => {
    if (activeFilter !== "All" && b.status !== activeFilter) return false;
    if (search) {
      const q = search.toLowerCase();
      if (
        !b.id.toLowerCase().includes(q) &&
        !b.customer.toLowerCase().includes(q)
      )
        return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">All Bookings</h2>
          <p className="mt-1 text-sm text-text-secondary">
            1,284 total bookings
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
          >
            <Download size={16} />
            Export CSV
          </button>
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg bg-brand-blue px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark"
          >
            <Plus size={16} />
            New Booking
          </button>
        </div>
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
            {s.delta && <p className="mt-1 text-xs text-success">{s.delta}</p>}
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-surface border border-border">
        <div className="flex flex-wrap items-center gap-3 p-5 pb-4">
          <h3 className="font-semibold text-text-primary mr-2">Bookings</h3>

          <div className="relative flex-1 min-w-55 max-w-xs">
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

          <div className="flex items-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActiveFilter(f)}
                className={clsx(
                  "rounded-3xl px-3 py-2 text-sm font-medium transition-colors",
                  activeFilter === f
                    ? "bg-brand-blue text-white"
                    : "border border-border bg-surface text-text-secondary hover:bg-surface-muted",
                )}
              >
                {f}
              </button>
            ))}
          </div>

          <select className="ml-auto rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary">
            <option>All Services</option>
            <option>Apartment</option>
            <option>Office</option>
            <option>End-of-Tenancy</option>
            <option>Windows</option>
            <option>Carpet</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-t border-border text-left text-[11px] uppercase tracking-wide text-text-muted">
                <th className="px-5 py-2 font-semibold">Booking ID</th>
                <th className="px-5 py-2 font-semibold">Customer</th>
                <th className="px-5 py-2 font-semibold">Service</th>
                <th className="px-5 py-2 font-semibold">Date &amp; Time</th>
                <th className="px-5 py-2 font-semibold">Cleaner</th>
                <th className="px-5 py-2 font-semibold">Amount</th>
                <th className="px-5 py-2 font-semibold">Payment</th>
                <th className="px-5 py-2 font-semibold">Status</th>
                <th className="px-5 py-2 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.id} className="border-t border-border">
                  <td className="px-5 py-3 font-medium">
                    <Link
                      to={`/bookings/${b.id.replace("#", "")}`}
                      className="text-brand-blue hover:underline"
                    >
                      {b.id}
                    </Link>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2 text-text-primary">
                      {/* <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-sky text-xs">
                        🙂
                      </span> */}
                      {b.customer}
                    </div>
                  </td>
                  <td className="px-5 py-3 text-text-secondary">{b.service}</td>
                  <td className="px-5 py-3 text-text-secondary">{b.date}</td>
                  <td className="px-5 py-3 text-text-secondary">{b.cleaner}</td>
                  <td className="px-5 py-3 font-medium text-text-primary">
                    {b.amount}
                  </td>
                  <td className="px-5 py-3">
                    <StatusBadge label={b.payment} tone={b.paymentTone} />
                  </td>
                  <td className="px-5 py-3">
                    <StatusBadge label={b.status} tone={b.statusTone} />
                  </td>
                  <td className="px-5 py-3">
                    {b.status === "Disputed" ? (
                      <Link
                        to={`/bookings/${b.id.replace("#", "")}/dispute`}
                        className="rounded-lg bg-danger px-3 py-1.5 text-xs font-semibold text-white hover:bg-danger/90"
                      >
                        Resolve
                      </Link>
                    ) : (
                      <Link
                        to={`/bookings/${b.id.replace("#", "")}`}
                        className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-text-secondary hover:bg-surface-muted"
                      >
                        View
                      </Link>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={9}
                    className="px-5 py-8 text-center text-sm text-text-muted"
                  >
                    No bookings match this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 p-5 pt-4 border-t border-border">
          <p className="text-sm text-text-secondary">
            Showing 1–{filtered.length} of 1,284 bookings
          </p>
          <div className="flex items-center gap-1">
            {[1, 2, 3].map((p) => (
              <button
                key={p}
                type="button"
                className={clsx(
                  "h-8 w-8 rounded-lg border border-border text-sm font-medium",
                  p === 1
                    ? "bg-brand-blue text-white"
                    : "text-text-secondary hover:bg-surface-muted",
                )}
              >
                {p}
              </button>
            ))}
            <span className="px-1 border border-border text-text-muted">…</span>
            <button
              type="button"
              className="h-8 w-8 rounded-lg border border-border text-sm font-medium text-text-secondary hover:bg-surface-muted"
            >
              214
            </button>
            <button
              type="button"
              className="h-8 w-8 rounded-lg border border-border text-sm font-medium  text-text-secondary hover:bg-surface-muted"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
