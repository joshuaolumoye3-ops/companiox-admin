import clsx from "clsx";
import { ClipboardList, Wallet, Sparkles, Users, Zap } from "lucide-react";
import { StatCard } from "@/components/ui/StatCard";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";

const STATS = [
  {
    label: "TOTAL BOOKINGS",
    value: "1,284",
    delta: "↑ 12% this week",
    deltaTone: "positive" as const,
    icon: ClipboardList,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  {
    label: "REVENUE (MTD)",
    value: "€28.4k",
    delta: "↑ 8% vs last month",
    deltaTone: "positive" as const,
    icon: Wallet,
    iconBg: "bg-yellow-50",
    iconColor: "text-yellow-600",
  },
  {
    label: "ACTIVE CLEANERS",
    value: "87",
    delta: "↑ 5 new this week",
    deltaTone: "positive" as const,
    icon: Sparkles,
    iconBg: "bg-sky-50",
    iconColor: "text-sky-600",
  },
  {
    label: "CUSTOMERS",
    value: "3,412",
    delta: "↑ 94 this month",
    deltaTone: "positive" as const,
    icon: Users,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    label: "JOBS TODAY",
    value: "34",
    delta: "12 in progress",
    deltaTone: "neutral" as const,
    icon: Zap,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-500",
  },
];

const REVENUE_DATA = [
  { day: "Mon", value: 60 },
  { day: "Tue", value: 75 },
  { day: "Wed", value: 64 },
  { day: "Thu", value: 80 },
  { day: "Fri", value: 70 },
  { day: "Sat", value: 100, peak: true },
  { day: "Sun", value: 72 },
];

const BOOKING_STATUS = [
  {
    label: "Completed",
    percent: 52,
    dot: "bg-brand-blue",
    color: "var(--color-brand-blue)",
  },
  {
    label: "Confirmed",
    percent: 22,
    dot: "bg-success",
    color: "var(--color-success)",
  },
  {
    label: "Pending",
    percent: 14,
    dot: "bg-warning",
    color: "var(--color-warning)",
  },
  {
    label: "Cancelled",
    percent: 12,
    dot: "bg-border",
    color: "var(--color-border)",
  },
];

const RECENT_BOOKINGS: {
  id: string;
  customer: string;
  service: string;
  date: string;
  cleaner: string;
  amount: string;
  status: string;
  tone: StatusTone;
}[] = [
  {
    id: "#KM-1284",
    customer: "Sarah M.",
    service: "Apartment",
    date: "Today 10:00",
    cleaner: "Maria S.",
    amount: "€109",
    status: "In Progress",
    tone: "blue",
  },
  {
    id: "#KM-1283",
    customer: "Tom K.",
    service: "Office",
    date: "Today 09:00",
    cleaner: "Klaus W.",
    amount: "€149",
    status: "Completed",
    tone: "green",
  },
  {
    id: "#KM-1282",
    customer: "Anna L.",
    service: "End-of-Tenancy",
    date: "Today 08:00",
    cleaner: "Eva B.",
    amount: "€220",
    status: "Pending Pay.",
    tone: "amber",
  },
  {
    id: "#KM-1281",
    customer: "Marc D.",
    service: "Windows",
    date: "Yest. 14:00",
    cleaner: "Hans P.",
    amount: "€59",
    status: "Disputed",
    tone: "red",
  },
  {
    id: "#KM-1280",
    customer: "Lisa R.",
    service: "Apartment",
    date: "Yest. 10:00",
    cleaner: "Maria S.",
    amount: "€89",
    status: "Completed",
    tone: "green",
  },
];

function buildDonutGradient(data: { percent: number; color: string }[]) {
  let cumulative = 0;
  const stops = data.map((d) => {
    const start = cumulative;
    cumulative += d.percent;
    return `${d.color} ${start}% ${cumulative}%`;
  });
  return `conic-gradient(${stops.join(", ")})`;
}

export function DashboardPage() {
  const totalBookings = BOOKING_STATUS.reduce((sum, s) => sum + s.percent, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">Overview</h2>
          <p className="mt-1 text-sm text-text-secondary">
            Today's platform snapshot
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>This month</option>
          </select>
          <button
            type="button"
            className="rounded-lg bg-brand-blue px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark"
          >
            Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {STATS.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-xl bg-surface border border-border p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-text-primary">
              Revenue — Last 7 Days
            </h3>
            <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-success">
              ↑ 8%
            </span>
          </div>
          <div className="flex h-40 gap-3">
            {REVENUE_DATA.map((d) => (
              <div
                key={d.day}
                className="flex h-full flex-1 flex-col justify-end"
              >
                <div
                  className={clsx(
                    "w-full rounded-t-md",
                    d.peak ? "bg-chart-bar-peak" : "bg-chart-bar",
                  )}
                  style={{ height: `${d.value}%` }}
                />
              </div>
            ))}
          </div>
          <div className="mt-2 flex gap-3">
            {REVENUE_DATA.map((d) => (
              <span
                key={d.day}
                className="flex-1 text-center text-xs text-text-muted"
              >
                {d.day}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-surface border border-border p-5">
          <h3 className="mb-4 font-semibold text-text-primary">
            Booking Status
          </h3>

          <div className="flex items-center justify-center">
            <div
              className="relative h-36 w-36 rounded-full"
              style={{ background: buildDonutGradient(BOOKING_STATUS) }}
            >
              <div className="absolute inset-3.5 flex flex-col items-center justify-center rounded-full bg-surface">
                <span className="text-lg font-bold text-text-primary">
                  {totalBookings}%
                </span>
                <span className="text-[10px] text-text-muted">tracked</span>
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {BOOKING_STATUS.map((s) => (
              <div key={s.label} className="flex items-center gap-2 text-sm">
                <span className={clsx("h-2.5 w-2.5 rounded-full", s.dot)} />
                <span className="text-text-secondary">{s.label}</span>
                <span className="ml-auto font-semibold text-text-primary">
                  {s.percent}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-surface border border-border">
        <div className="flex items-center justify-between p-5 pb-4">
          <h3 className="font-semibold text-text-primary">Recent Bookings</h3>
          <button
            type="button"
            className="text-sm font-medium text-brand-blue hover:underline"
          >
            View all →
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-t border-border text-left text-[11px] uppercase tracking-wide text-text-muted">
                <th className="px-5 py-2 font-semibold">ID</th>
                <th className="px-5 py-2 font-semibold">Customer</th>
                <th className="px-5 py-2 font-semibold">Service</th>
                <th className="px-5 py-2 font-semibold">Date</th>
                <th className="px-5 py-2 font-semibold">Cleaner</th>
                <th className="px-5 py-2 font-semibold">Amount</th>
                <th className="px-5 py-2 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {RECENT_BOOKINGS.map((b) => (
                <tr key={b.id} className="border-t border-border">
                  <td className="px-5 py-3 font-medium text-text-primary">
                    {b.id}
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
                    <StatusBadge label={b.status} tone={b.tone} />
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
