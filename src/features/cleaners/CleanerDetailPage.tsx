import { Link, useParams } from "react-router-dom";
import {
  ChevronLeft,
  MessageSquare,
  AlertTriangle,
  Briefcase,
  Star,
  Wallet,
  TrendingUp,
} from "lucide-react";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";

const RECENT_JOBS: {
  id: string;
  service: string;
  date: string;
  customer: string;
  earnings: string;
  rating: number;
  status: string;
  tone: StatusTone;
}[] = [
  {
    id: "#KM-1284",
    service: "Apartment",
    date: "05 Jun",
    customer: "Sarah M.",
    earnings: "€87.20",
    rating: 5,
    status: "In Progress",
    tone: "blue",
  },
  {
    id: "#KM-1240",
    service: "Apartment",
    date: "29 May",
    customer: "Sarah M.",
    earnings: "€71.20",
    rating: 5,
    status: "Completed",
    tone: "green",
  },
  {
    id: "#KM-1210",
    service: "Office",
    date: "22 May",
    customer: "Tom K.",
    earnings: "€119.20",
    rating: 4,
    status: "Completed",
    tone: "green",
  },
];

const RATING_BREAKDOWN = [
  { stars: 5, percent: 88 },
  { stars: 4, percent: 10 },
  { stars: 3, percent: 2 },
  { stars: 1, percent: 0 },
];

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

function Stars({ count }: { count: number }) {
  return (
    <span className="text-amber-400">
      {"★".repeat(count)}
      <span className="text-border">{"★".repeat(5 - count)}</span>
    </span>
  );
}

export function CleanerDetailPage() {
  const { slug } = useParams();
  const cleanerSlug = slug ?? "maria-s";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm">
          <Link
            to="/cleaners"
            className="flex items-center gap-1 text-text-secondary hover:text-text-primary"
          >
            <ChevronLeft size={16} />
            Cleaners
          </Link>
          <span className="text-text-muted">/</span>
          <span className="font-semibold text-text-primary">Maria S.</span>
          <StatusBadge label="Active" tone="green" />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
          >
            <MessageSquare size={15} />
            Message
          </button>
          <Link
            to={`/cleaners/${cleanerSlug}/actions`}
            className="flex items-center gap-2 rounded-lg bg-amber-50 px-4 py-2 text-sm font-semibold text-warning hover:bg-amber-100"
          >
            <AlertTriangle size={15} />
            Actions
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-5 min-w-0">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl bg-surface border border-border p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">
                Total Jobs
              </p>
              <p className="mt-1 text-2xl font-bold text-text-primary">127</p>
              <p className="mt-1 text-xs text-success">↑ 8 this month</p>
            </div>
            <div className="rounded-xl bg-surface border border-border p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">
                Rating
              </p>
              <p className="mt-1 text-2xl font-bold text-text-primary">4.9 ★</p>
              <p className="mt-1 text-xs text-text-muted">98% positive</p>
            </div>
            <div className="rounded-xl bg-surface border border-border p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">
                Earnings MTD
              </p>
              <p className="mt-1 text-2xl font-bold text-text-primary">
                €1,240
              </p>
            </div>
            <div className="rounded-xl bg-surface border border-border p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">
                Completion Rate
              </p>
              <p className="mt-1 text-2xl font-bold text-text-primary">98%</p>
              <p className="mt-1 text-xs text-success">Excellent</p>
            </div>
          </div>

          <div className="rounded-xl bg-surface border border-border">
            <div className="flex items-center justify-between border-b border-border p-5 pb-4">
              <h3 className="font-semibold text-text-primary">Recent Jobs</h3>
              <button
                type="button"
                className="rounded-lg border border-border px-3 py-1.5 text-sm font-medium text-text-secondary hover:bg-surface-muted"
              >
                View All
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-[11px] uppercase tracking-wide text-text-muted">
                    <th className="px-5 py-2 font-semibold">Booking</th>
                    <th className="px-5 py-2 font-semibold">Service</th>
                    <th className="px-5 py-2 font-semibold">Date</th>
                    <th className="px-5 py-2 font-semibold">Customer</th>
                    <th className="px-5 py-2 font-semibold">Earnings</th>
                    <th className="px-5 py-2 font-semibold">Rating</th>
                    <th className="px-5 py-2 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {RECENT_JOBS.map((j) => (
                    <tr key={j.id} className="border-t border-border">
                      <td className="px-5 py-3 font-medium">
                        <Link
                          to={`/bookings/${j.id.replace("#", "")}`}
                          className="text-brand-blue hover:underline"
                        >
                          {j.id}
                        </Link>
                      </td>
                      <td className="px-5 py-3 text-text-secondary">
                        {j.service}
                      </td>
                      <td className="px-5 py-3 text-text-secondary">
                        {j.date}
                      </td>
                      <td className="px-5 py-3 text-text-secondary">
                        {j.customer}
                      </td>
                      <td className="px-5 py-3 font-medium text-text-primary">
                        {j.earnings}
                      </td>
                      <td className="px-5 py-3">
                        <Stars count={j.rating} />
                      </td>
                      <td className="px-5 py-3">
                        <StatusBadge label={j.status} tone={j.tone} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-xl bg-surface border border-border p-5">
            <h3 className="mb-4 font-semibold text-text-primary">
              Rating Breakdown
            </h3>
            <div className="space-y-2.5">
              {RATING_BREAKDOWN.map((r) => (
                <div key={r.stars} className="flex items-center gap-3 text-sm">
                  <span className="w-6 shrink-0 text-text-secondary">
                    {r.stars}★
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-muted">
                    <div
                      className={
                        r.percent > 0
                          ? "h-full rounded-full bg-brand-blue"
                          : "h-full"
                      }
                      style={{ width: `${r.percent}%` }}
                    />
                  </div>
                  <span className="w-10 shrink-0 text-right text-text-secondary">
                    {r.percent}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-5 min-w-0">
          <div className="rounded-xl bg-surface border border-border overflow-hidden">
            <div className="bg-[#1c5c4a] text-white p-5">
              <div className="flex items-center gap-3">
                {/* <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-xl">
                  🧹
                </span> */}
                <div>
                  <p className="font-semibold leading-tight">Maria S.</p>
                  <p className="text-xs text-white/60">maria@cleannow.de</p>
                </div>
              </div>
              <div className="mt-3">
                <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-medium">
                  ★ Top Provider
                </span>
              </div>
            </div>

            <div className="divide-y divide-border px-5 text-sm">
              <div className="flex items-center justify-between py-3">
                <span className="text-text-muted">Phone</span>
                <span className="font-medium text-text-primary">
                  +49 821 998877
                </span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-text-muted">Commission</span>
                <span className="font-medium text-text-primary">20%</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-text-muted">Contract</span>
                <span className="font-medium text-text-primary">Signed</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-text-muted">Insurance</span>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-success">
                  Valid
                </span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-text-muted">IBAN</span>
                <span className="font-medium text-text-primary">
                  DE89 •••• 1234
                </span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-text-muted">Available Balance</span>
                <span className="font-medium text-text-primary">€1,240.00</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-surface border border-border p-5">
            <h3 className="mb-3 font-semibold text-text-primary">
              Services Offered
            </h3>
            <div className="flex flex-wrap gap-2">
              {["Apartment", "Office", "Windows"].map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-brand-sky px-2.5 py-1 text-xs font-medium text-brand-blue-dark"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-surface border border-border p-5">
            <h3 className="mb-3 font-semibold text-text-primary">
              Availability
            </h3>
            <div className="space-y-2 text-sm">
              {DAYS.map((d) => (
                <div key={d} className="flex items-center justify-between">
                  <span className="text-text-secondary">{d}</span>
                  <span className="h-2 w-2 rounded-full bg-success" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
