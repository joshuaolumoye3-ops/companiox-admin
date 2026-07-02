import { useState } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { Search, Download } from "lucide-react";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";

const SUMMARY = [
  { label: "TOTAL", value: "3,412" },
  { label: "ACTIVE (30D)", value: "1,890", delta: "↑ 12%" },
  { label: "NEW THIS MONTH", value: "94" },
  { label: "SUSPENDED", value: "7", valueTone: "text-danger" },
];

const FILTERS = ["All", "Active", "Suspended", "Recurring"] as const;

type Customer = {
  slug: string;
  name: string;
  email: string;
  phone: string;
  joined: string;
  bookings: number;
  spent: string;
  lastActive: string;
  status: string;
  statusTone: StatusTone;
  actionLabel: string;
  actionTone: "default" | "danger";
};

const CUSTOMERS: Customer[] = [
  {
    slug: "sarah-mueller",
    name: "Sarah Mueller",
    email: "sarah@email.com",
    phone: "+49 821 123456",
    joined: "Jan 2025",
    bookings: 8,
    spent: "€720",
    lastActive: "Today",
    status: "Active",
    statusTone: "green",
    actionLabel: "View",
    actionTone: "default",
  },
  {
    slug: "tom-kraft",
    name: "Tom Kraft",
    email: "tom@work.de",
    phone: "+49 821 234567",
    joined: "Feb 2025",
    bookings: 14,
    spent: "€1,820",
    lastActive: "Today",
    status: "Recurring",
    statusTone: "blue",
    actionLabel: "View",
    actionTone: "default",
  },
  {
    slug: "anna-lange",
    name: "Anna Lange",
    email: "anna@home.de",
    phone: "+49 821 345678",
    joined: "Mar 2025",
    bookings: 3,
    spent: "€380",
    lastActive: "3 days ago",
    status: "Active",
    statusTone: "green",
    actionLabel: "View",
    actionTone: "default",
  },
  {
    slug: "marc-decker",
    name: "Marc Decker",
    email: "marc@email.de",
    phone: "+49 821 456789",
    joined: "Apr 2025",
    bookings: 2,
    spent: "€128",
    lastActive: "Yesterday",
    status: "Dispute Open",
    statusTone: "amber",
    actionLabel: "View",
    actionTone: "default",
  },
  {
    slug: "lisa-roth",
    name: "Lisa Roth",
    email: "lisa@email.de",
    phone: "+49 821 567890",
    joined: "Jan 2025",
    bookings: 6,
    spent: "€560",
    lastActive: "2 days ago",
    status: "Active",
    statusTone: "green",
    actionLabel: "View",
    actionTone: "default",
  },
  {
    slug: "felix-braun",
    name: "Felix Braun",
    email: "felix@corp.de",
    phone: "+49 821 678901",
    joined: "Dec 2024",
    bookings: 22,
    spent: "€3,180",
    lastActive: "Today",
    status: "Recurring",
    statusTone: "blue",
    actionLabel: "View",
    actionTone: "default",
  },
  {
    slug: "petra-weber",
    name: "Petra Weber",
    email: "petra@email.de",
    phone: "+49 821 789012",
    joined: "May 2025",
    bookings: 1,
    spent: "€49",
    lastActive: "1 week ago",
    status: "Suspended",
    statusTone: "red",
    actionLabel: "Review",
    actionTone: "danger",
  },
];

export function CustomersPage() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof FILTERS)[number]>("All");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">All Customers</h2>
          <p className="mt-1 text-sm text-text-secondary">
            3,412 registered customers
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
            {s.delta && <p className="mt-1 text-xs text-success">{s.delta}</p>}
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
              placeholder="Search name, email, phone..."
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
                  "rounded-2xl px-3 py-2 text-sm font-medium transition-colors",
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
            <option>Sort: Recent</option>
            <option>Sort: Total Spent</option>
            <option>Sort: Most Bookings</option>
            <option>Sort: Name A–Z</option>
          </select>
        </div>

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
                <th className="px-5 py-2 font-semibold">Last Active</th>
                <th className="px-5 py-2 font-semibold">Status</th>
                <th className="px-5 py-2 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {CUSTOMERS.map((c) => (
                <tr key={c.slug} className="border-t border-border">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2 font-medium text-text-primary">
                      {/* <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-sky text-xs">
                        🙂
                      </span> */}
                      {c.name}
                    </div>
                  </td>
                  <td className="px-5 py-3 text-text-secondary">{c.email}</td>
                  <td className="px-5 py-3 text-text-secondary">{c.phone}</td>
                  <td className="px-5 py-3 text-text-secondary">{c.joined}</td>
                  <td className="px-5 py-3 text-text-secondary">
                    {c.bookings}
                  </td>
                  <td className="px-5 py-3 font-medium text-text-primary">
                    {c.spent}
                  </td>
                  <td className="px-5 py-3 text-text-secondary">
                    {c.lastActive}
                  </td>
                  <td className="px-5 py-3">
                    <StatusBadge label={c.status} tone={c.statusTone} />
                  </td>
                  <td className="px-5 py-3">
                    {c.actionTone === "danger" ? (
                      <Link
                        to={`/customers/${c.slug}/actions`}
                        className="rounded-lg bg-danger px-3 py-1.5 text-xs font-semibold text-white hover:bg-danger/90"
                      >
                        {c.actionLabel}
                      </Link>
                    ) : (
                      <Link
                        to={`/customers/${c.slug}`}
                        className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-text-secondary hover:bg-surface-muted"
                      >
                        {c.actionLabel}
                      </Link>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 p-5 pt-4 border-t border-border">
          <p className="text-sm text-text-secondary">
            Showing 1–7 of 3,412 customers
          </p>
          <div className="flex items-center gap-1">
            {[1, 2, 3].map((p) => (
              <button
                key={p}
                type="button"
                className={clsx(
                  "h-8 w-8 rounded-lg border border-bordertext-sm font-medium",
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
              488
            </button>
            <button
              type="button"
              className="h-8 w-8 rounded-lg border border-border text-sm font-medium text-text-secondary hover:bg-surface-muted"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
