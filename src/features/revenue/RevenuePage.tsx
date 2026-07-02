import { Download } from "lucide-react";

const DAILY_REVENUE = [
  { day: "1", value: 55 },
  { day: "2", value: 68 },
  { day: "3", value: 60 },
  { day: "4", value: 100, peak: true },
  { day: "5", value: 78 },
  { day: "6", value: 73 },
  { day: "7", value: 62 },
];

const REVENUE_BY_SERVICE = [
  { label: "Apartment", percent: 50, color: "bg-brand-blue" },
  { label: "Office", percent: 25, color: "bg-success" },
  { label: "End-of-Tenancy", percent: 15, color: "bg-warning" },
  { label: "Other", percent: 10, color: "bg-purple-500" },
];

const TOP_CLEANERS = [
  {
    rank: 1,
    name: "Maria S.",
    jobs: 24,
    gross: "€2,616",
    commission: "€523",
    payout: "€2,093",
  },
  {
    rank: 2,
    name: "Klaus W.",
    jobs: 19,
    gross: "€1,824",
    commission: "€365",
    payout: "€1,459",
  },
  {
    rank: 3,
    name: "Eva B.",
    jobs: 16,
    gross: "€1,680",
    commission: "€336",
    payout: "€1,344",
  },
];

const RANK_COLORS: Record<number, string> = {
  1: "text-amber-500",
  2: "text-gray-400",
  3: "text-orange-700",
};

export function RevenuePage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">
            Revenue Dashboard
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Financial overview — June 2025
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary">
            <option>This Month</option>
            <option>Last Month</option>
            <option>This Quarter</option>
            <option>This Year</option>
          </select>
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
          >
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl bg-brand-navy p-5 text-white">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-white/60">
            Total Revenue MTD
          </p>
          <p className="mt-2 text-3xl font-bold">€28,400</p>
          <p className="mt-2 text-xs text-emerald-300">↑ 8% vs last month</p>
        </div>

        <div className="rounded-xl bg-surface border border-border p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">
            Commission Earned
          </p>
          <p className="mt-2 text-3xl font-bold text-success">€5,680</p>
          <p className="mt-2 text-xs text-text-muted">20% of revenue</p>
        </div>

        <div className="rounded-xl bg-surface border border-border p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">
            Cleaner Payouts
          </p>
          <p className="mt-2 text-3xl font-bold text-text-primary">€22,720</p>
          <p className="mt-2 text-xs text-text-muted">80% of revenue</p>
        </div>

        <div className="rounded-xl bg-surface border border-border p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">
            Avg Booking Value
          </p>
          <p className="mt-2 text-3xl font-bold text-text-primary">€91</p>
          <p className="mt-2 text-xs text-success">↑ €4 vs last mo.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-xl bg-surface border border-border">
          <h3 className="border-b border-border p-5 pb-4 font-semibold text-text-primary">
            Daily Revenue — June 2025
          </h3>
          <div className="p-5">
            <div className="flex h-40 items-end justify-between gap-3">
              {DAILY_REVENUE.map((d) => (
                <div
                  key={d.day}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                >
                  <div
                    className={
                      d.peak
                        ? "w-full rounded-t-md bg-chart-bar-peak"
                        : "w-full rounded-t-md bg-chart-bar"
                    }
                    style={{ height: `${d.value}%` }}
                  />
                  <span className="text-xs text-text-muted">{d.day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-surface border border-border">
          <h3 className="border-b border-border p-5 pb-4 font-semibold text-text-primary">
            Revenue by Service
          </h3>
          <div className="p-5">
            <div className="space-y-4">
              {REVENUE_BY_SERVICE.map((s) => (
                <div key={s.label}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-primary">{s.label}</span>
                    <span className="font-semibold text-text-primary">
                      {s.percent}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-muted">
                    <div
                      className={`h-full rounded-full ${s.color}`}
                      style={{ width: `${s.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-surface border border-border">
        <h3 className="border-b border-border p-5 pb-4 font-semibold text-text-primary">
          Top Earning Cleaners — June
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-wide text-text-muted">
                <th className="px-5 py-2 font-semibold">Rank</th>
                <th className="px-5 py-2 font-semibold">Cleaner</th>
                <th className="px-5 py-2 font-semibold">Jobs</th>
                <th className="px-5 py-2 font-semibold">Gross</th>
                <th className="px-5 py-2 font-semibold">Commission (20%)</th>
                <th className="px-5 py-2 font-semibold">Cleaner Payout</th>
              </tr>
            </thead>
            <tbody>
              {TOP_CLEANERS.map((c) => (
                <tr key={c.rank} className="border-t border-border">
                  <td className={`px-5 py-3 font-bold ${RANK_COLORS[c.rank]}`}>
                    #{c.rank}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2 font-medium text-text-primary">
                      {/* <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-sky text-xs">
                        🙂
                      </span> */}
                      {c.name}
                    </div>
                  </td>
                  <td className="px-5 py-3 text-text-secondary">{c.jobs}</td>
                  <td className="px-5 py-3 font-medium text-text-primary">
                    {c.gross}
                  </td>
                  <td className="px-5 py-3 font-medium text-success">
                    {c.commission}
                  </td>
                  <td className="px-5 py-3 font-medium text-text-primary">
                    {c.payout}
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
