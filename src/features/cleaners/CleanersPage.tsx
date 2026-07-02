import { useState } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { Search, Download } from "lucide-react";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";

const SUMMARY = [
  { label: "TOTAL", value: "87" },
  { label: "ACTIVE", value: "74", valueTone: "text-success" },
  { label: "PENDING APPROVAL", value: "3", valueTone: "text-warning" },
  { label: "AVG RATING", value: "4.7 ★" },
  { label: "SUSPENDED", value: "2", valueTone: "text-danger" },
];

const FILTERS = ["All", "Active", "Suspended"] as const;

type Cleaner = {
  slug: string;
  name: string;
  email: string;
  services: string;
  rating: string;
  jobs: string;
  earnings: string;
  insurance: string;
  insuranceTone: StatusTone;
  status: string;
  statusTone: StatusTone;
  action: "view" | "verify" | "review";
  pending?: boolean;
};

const CLEANERS: Cleaner[] = [
  {
    slug: "maria-s",
    name: "Maria S.",
    email: "maria@clean.de",
    services: "Apt, Office, Win",
    rating: "★ 4.9",
    jobs: "127",
    earnings: "€1,240",
    insurance: "Valid",
    insuranceTone: "green",
    status: "Active",
    statusTone: "green",
    action: "view",
  },
  {
    slug: "klaus-w",
    name: "Klaus W.",
    email: "klaus@clean.de",
    services: "Office, Carpet",
    rating: "★ 4.7",
    jobs: "89",
    earnings: "€860",
    insurance: "Valid",
    insuranceTone: "green",
    status: "Active",
    statusTone: "green",
    action: "view",
  },
  {
    slug: "eva-b",
    name: "Eva B.",
    email: "eva@clean.de",
    services: "Apt, End-of-Ten",
    rating: "★ 4.8",
    jobs: "64",
    earnings: "€720",
    insurance: "Expiring",
    insuranceTone: "amber",
    status: "Active",
    statusTone: "green",
    action: "view",
  },
  {
    slug: "dieter-m",
    name: "Dieter M.",
    email: "dieter@email.de",
    services: "Apt, Windows",
    rating: "★ —",
    jobs: "0",
    earnings: "—",
    insurance: "Pending",
    insuranceTone: "amber",
    status: "Pending Approval",
    statusTone: "amber",
    action: "verify",
    pending: true,
  },
  {
    slug: "ingrid-k",
    name: "Ingrid K.",
    email: "ingrid@email.de",
    services: "Office, Laundry",
    rating: "★ —",
    jobs: "0",
    earnings: "—",
    insurance: "Pending",
    insuranceTone: "amber",
    status: "Pending Approval",
    statusTone: "amber",
    action: "verify",
    pending: true,
  },
  {
    slug: "hans-p",
    name: "Hans P.",
    email: "hans@clean.de",
    services: "Windows, Apt",
    rating: "★ 4.3",
    jobs: "42",
    earnings: "€360",
    insurance: "Valid",
    insuranceTone: "green",
    status: "Suspended",
    statusTone: "red",
    action: "review",
  },
];

export function CleanersPage() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof FILTERS)[number]>("All");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">All Cleaners</h2>
          <p className="mt-1 text-sm text-text-secondary">
            87 registered cleaning professionals
          </p>
        </div>
        <div className="flex items-center gap-3">
          <StatusBadge label="3 Pending Approval" tone="amber" />
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
          >
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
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
            Cleaner Accounts
          </h3>

          <div className="relative flex-1 min-w-[220px] max-w-xs">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
            />
            <input
              type="text"
              placeholder="Search cleaner name, email"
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
            <span className="rounded-2xl bg-amber-100 border border-amber-200 px-3 py-2 text-sm font-medium text-warning">
              Pending (3)
            </span>
          </div>

          <select className="ml-auto rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary">
            <option>Sort: Rating</option>
            <option>Sort: Jobs</option>
            <option>Sort: Earnings</option>
            <option>Sort: Name A–Z</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-t border-border text-left text-[11px] uppercase tracking-wide text-text-muted">
                <th className="px-5 py-2 font-semibold">Cleaner</th>
                <th className="px-5 py-2 font-semibold">Email</th>
                <th className="px-5 py-2 font-semibold">Services</th>
                <th className="px-5 py-2 font-semibold">Rating</th>
                <th className="px-5 py-2 font-semibold">Jobs</th>
                <th className="px-5 py-2 font-semibold">Earnings (MTD)</th>
                <th className="px-5 py-2 font-semibold">Insurance</th>
                <th className="px-5 py-2 font-semibold">Status</th>
                <th className="px-5 py-2 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {CLEANERS.map((c) => (
                <tr
                  key={c.slug}
                  className={clsx(
                    "border-t border-border",
                    c.pending && "bg-amber-50/50",
                  )}
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2 font-medium text-text-primary">
                      {/* <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-sky text-xs">
                        🙂
                      </span> */}
                      {c.name}
                    </div>
                  </td>
                  <td className="px-5 py-3 text-text-secondary">{c.email}</td>
                  <td className="px-5 py-3 text-text-secondary">
                    {c.services}
                  </td>
                  <td className="px-5 py-3 font-medium text-amber-500">
                    {c.rating}
                  </td>
                  <td className="px-5 py-3 text-text-secondary">{c.jobs}</td>
                  <td className="px-5 py-3 font-medium text-text-primary">
                    {c.earnings}
                  </td>
                  <td className="px-5 py-3">
                    <StatusBadge label={c.insurance} tone={c.insuranceTone} />
                  </td>
                  <td className="px-5 py-3">
                    <StatusBadge label={c.status} tone={c.statusTone} />
                  </td>
                  <td className="px-5 py-3">
                    {c.action === "view" && (
                      <Link
                        to={`/cleaners/${c.slug}`}
                        className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-text-secondary hover:bg-surface-muted"
                      >
                        View
                      </Link>
                    )}
                    {c.action === "verify" && (
                      <Link
                        to={`/cleaners/${c.slug}/verify`}
                        className="rounded-lg bg-amber-100 px-3 py-1.5 text-xs font-semibold text-warning hover:bg-amber-200"
                      >
                        Review
                      </Link>
                    )}
                    {c.action === "review" && (
                      <Link
                        to={`/cleaners/${c.slug}/actions`}
                        className="rounded-lg bg-danger px-3 py-1.5 text-xs font-semibold text-white hover:bg-danger/90"
                      >
                        Review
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
            Showing 1–6 of 87 cleaners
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
            <button
              type="button"
              className="h-8 w-8 rounded-lg border border-bordertext-sm font-medium text-text-secondary hover:bg-surface-muted"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
