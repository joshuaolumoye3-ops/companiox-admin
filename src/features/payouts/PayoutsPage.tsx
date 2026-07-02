import { useState } from "react";
import clsx from "clsx";
import { Sparkles } from "lucide-react";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";

const FILTERS = ["All", "Pending", "Processing", "On Hold"] as const;

const SUMMARY = [
  {
    label: "PENDING",
    value: "€12,480",
    sub: "34 cleaners",
    valueTone: "text-warning",
  },
  {
    label: "PROCESSING",
    value: "€3,240",
    sub: "8 cleaners",
    valueTone: "text-brand-blue",
  },
  {
    label: "PAID THIS WEEK",
    value: "€22,720",
    sub: "74 cleaners",
    valueTone: "text-success",
  },
  {
    label: "ON HOLD",
    value: "€1,080",
    sub: "3 blocked",
    valueTone: "text-danger",
  },
];

type Payout = {
  name: string;
  iban: string;
  jobs: number;
  gross: string;
  commission: string;
  net: string;
  status: string;
  statusTone: StatusTone;
  actions: ("release" | "hold" | "view" | "decline")[];
};

const PAYOUTS: Payout[] = [
  {
    name: "Maria S.",
    iban: "DE89 ···· 00",
    jobs: 8,
    gross: "€872",
    commission: "€174",
    net: "€698",
    status: "Pending",
    statusTone: "amber",
    actions: ["release", "hold"],
  },
  {
    name: "Klaus W.",
    iban: "DE12 ···· 11",
    jobs: 6,
    gross: "€648",
    commission: "€130",
    net: "€518",
    status: "Pending",
    statusTone: "amber",
    actions: ["release", "hold"],
  },
  {
    name: "Eva B.",
    iban: "DE45 ···· 22",
    jobs: 5,
    gross: "€520",
    commission: "€104",
    net: "€416",
    status: "Processing",
    statusTone: "blue",
    actions: ["view"],
  },
  {
    name: "Hans P.",
    iban: "DE78 ···· 33",
    jobs: 3,
    gross: "€270",
    commission: "€54",
    net: "€216",
    status: "On Hold",
    statusTone: "red",
    actions: ["release", "decline"],
  },
];

export function PayoutsPage() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof FILTERS)[number]>("All");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">
            Cleaner Payouts
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Manage weekly payout cycle
          </p>
        </div>
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-2 text-sm font-semibold text-success hover:bg-emerald-100"
        >
          <Sparkles size={15} />
          Trigger All Payouts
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
            <p className={clsx("mt-2 text-2xl font-bold", s.valueTone)}>
              {s.value}
            </p>
            <p className="mt-1 text-xs text-text-muted">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-surface border border-border">
        <div className="flex flex-wrap items-center justify-between gap-3 p-5 pb-4">
          <h3 className="font-semibold text-text-primary">Payout Queue</h3>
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
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-t border-border text-left text-[11px] uppercase tracking-wide text-text-muted">
                <th className="px-5 py-2 font-semibold">Cleaner</th>
                <th className="px-5 py-2 font-semibold">IBAN</th>
                <th className="px-5 py-2 font-semibold">Jobs</th>
                <th className="px-5 py-2 font-semibold">Gross</th>
                <th className="px-5 py-2 font-semibold">Commission</th>
                <th className="px-5 py-2 font-semibold">Net Payout</th>
                <th className="px-5 py-2 font-semibold">Status</th>
                <th className="px-5 py-2 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {PAYOUTS.map((p) => (
                <tr key={p.name} className="border-t border-border">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2 font-medium text-text-primary">
                      {/* <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-sky text-xs">
                        🙂
                      </span> */}
                      {p.name}
                    </div>
                  </td>
                  <td className="px-5 py-3 font-mono text-xs text-text-secondary">
                    {p.iban}
                  </td>
                  <td className="px-5 py-3 text-text-secondary">{p.jobs}</td>
                  <td className="px-5 py-3 font-medium text-text-primary">
                    {p.gross}
                  </td>
                  <td className="px-5 py-3 font-medium text-success">
                    {p.commission}
                  </td>
                  <td className="px-5 py-3 font-semibold text-text-primary">
                    {p.net}
                  </td>
                  <td className="px-5 py-3">
                    <StatusBadge label={p.status} tone={p.statusTone} />
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      {p.actions.includes("release") && (
                        <button
                          type="button"
                          className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-success hover:bg-emerald-100"
                        >
                          Release
                        </button>
                      )}
                      {p.actions.includes("hold") && (
                        <button
                          type="button"
                          className="rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-semibold text-warning hover:bg-amber-100"
                        >
                          Hold
                        </button>
                      )}
                      {p.actions.includes("view") && (
                        <button
                          type="button"
                          className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-text-secondary hover:bg-surface-muted"
                        >
                          View
                        </button>
                      )}
                      {p.actions.includes("decline") && (
                        <button
                          type="button"
                          className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-danger hover:bg-red-100"
                        >
                          Decline
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 p-5 pt-4 border-t border-border">
          <p className="text-sm text-text-secondary">
            Showing 4 of 34 pending cleaners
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
