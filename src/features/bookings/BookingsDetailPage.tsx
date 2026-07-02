import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { MessageSquare } from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { usePageHeaderStore } from "@/store/pageHeaderStore";

const TIMELINE = [
  {
    label: "Booking created",
    meta: "05 Jun 09:15 · by customer",
    state: "done" as const,
  },
  {
    label: "Payment authorized",
    meta: "05 Jun 09:16 · Visa ending 4321",
    state: "done" as const,
  },
  {
    label: "Cleaner assigned",
    meta: "05 Jun 09:18 · Maria S. accepted",
    state: "done" as const,
  },
  {
    label: "Job started",
    meta: "05 Jun 10:02 · cleaner checked in",
    state: "active" as const,
  },
  { label: "Job completion (pending)", meta: "", state: "pending" as const },
];

export function BookingDetailPage() {
  const { id } = useParams();
  const bookingId = id ?? "KM-1284";
  const setPageHeader = usePageHeaderStore((s) => s.setPageHeader);
  const clearPageHeader = usePageHeaderStore((s) => s.clearPageHeader);

  useEffect(() => {
    setPageHeader(
      [{ label: "Bookings", to: "/bookings" }, { label: `#${bookingId}` }],
      { label: "In Progress", tone: "blue" },
    );
    return () => clearPageHeader();
  }, [bookingId, setPageHeader, clearPageHeader]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">
            Booking #{bookingId}
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Created 5 June 2025 at 09:15
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to={`/bookings/${bookingId}/override`}
            className="rounded-lg bg-amber-50 px-4 py-2 text-sm font-semibold text-warning hover:bg-amber-100"
          >
            Override Status
          </Link>
          <Link
            to={`/bookings/${bookingId}/dispute`}
            className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-danger hover:bg-red-100"
          >
            Flag Dispute
          </Link>
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
          >
            <MessageSquare size={15} />
            Message Parties
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[2fr_1fr]">
        {/* ── Left column ── */}
        <div className="space-y-5">
          <div className="rounded-xl bg-surface border border-border">
            <h3 className="border-b border-border p-5 pb-4 font-semibold text-text-primary">
              Booking Details
            </h3>
            <dl className="divide-y divide-border px-5">
              <Row label="Service" value="🏠 Apartment Cleaning" />
              <Row label="Date & Time" value="Thu 5 June 2025 · 10:00–12:00" />
              <Row label="Address" value="Schöpplerstr. 14, 86154 Augsburg" />
              <Row label="Rooms" value="3 rooms" />
              <Row label="Extras" value="Window cleaning, Oven" />
              <Row label="Frequency" value="One-time" />
              <Row label="Duration Est." value="2 hours" />
              <Row label="Special Notes" value="Ring bell 2, Floor 2" last />
            </dl>
          </div>

          <div className="rounded-xl bg-surface border border-border">
            <h3 className="border-b border-border p-5 pb-4 font-semibold text-text-primary">
              Payment Breakdown
            </h3>
            <dl className="divide-y divide-border px-5">
              <Row label="Base Price" value="€89.00" />
              <Row label="Window Extra" value="€5.00" />
              <Row label="Oven Extra" value="€15.00" />
              <Row
                label="Total Charged"
                value="€109.00"
                valueClass="font-bold text-text-primary"
              />
              <Row
                label="Platform Commission (20%)"
                value="€21.80"
                valueClass="font-medium text-success"
              />
              <Row label="Cleaner Payout" value="€87.20" />
              <div className="flex items-center justify-between py-3 text-sm">
                <span className="text-text-secondary">Payout Status</span>
                <StatusBadge label="Held (job in progress)" tone="amber" />
              </div>
              <Row
                label="Stripe Payment ID"
                value="pi_3PqX8A2eZvKYIo2C"
                valueClass="font-mono text-xs text-text-secondary"
                last
              />
            </dl>
          </div>

          <div className="rounded-xl bg-surface border border-border p-5">
            <h3 className="mb-4 font-semibold text-text-primary">Timeline</h3>
            <div className="space-y-4">
              {TIMELINE.map((t, i) => (
                <div key={t.label} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span
                      className={
                        t.state === "done"
                          ? "h-2.5 w-2.5 rounded-full bg-success"
                          : t.state === "active"
                            ? "h-2.5 w-2.5 rounded-full bg-brand-blue"
                            : "h-2.5 w-2.5 rounded-full border-2 border-border bg-surface"
                      }
                    />
                    {i < TIMELINE.length - 1 && (
                      <span className="mt-1 w-px flex-1 bg-border" />
                    )}
                  </div>
                  <div className="pb-1">
                    <p
                      className={
                        t.state === "pending"
                          ? "text-sm font-medium text-text-muted"
                          : "text-sm font-medium text-text-primary"
                      }
                    >
                      {t.label}
                    </p>
                    {t.meta && (
                      <p className="text-xs text-text-muted">{t.meta}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Right column — two-tone cards ── */}
        <div className="space-y-5">
          {/* Customer card */}
          <div className="overflow-hidden rounded-xl border border-border">
            {/* Coloured header */}
            <div className="bg-brand-blue p-5 text-white">
              <div className="flex items-center gap-3">
                {/* <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-xl">
                  🙂
                </span> */}
                <div>
                  <p className="font-semibold leading-tight">Sarah Mueller</p>
                  <p className="text-xs text-white/60">sarah@email.com</p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-medium">
                  Customer
                </span>
                <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-medium">
                  8 bookings
                </span>
              </div>
            </div>
            {/* White body */}
            <div className="bg-surface p-5">
              <dl className="divide-y divide-border text-sm">
                <div className="flex items-center justify-between py-3">
                  <span className="text-text-secondary">Phone</span>
                  <span className="font-medium text-text-primary">
                    +49 821 123456
                  </span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-text-secondary">Member Since</span>
                  <span className="font-medium text-text-primary">
                    Jan 2025
                  </span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-text-secondary">Total Spent</span>
                  <span className="font-medium text-text-primary">€720</span>
                </div>
              </dl>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  className="flex-1 rounded-lg border border-border py-2 text-sm font-semibold text-text-primary hover:bg-surface-muted"
                >
                  View Profile
                </button>
                <button
                  type="button"
                  className="flex-1 rounded-lg bg-brand-blue py-2 text-sm font-semibold text-white hover:bg-brand-blue-dark"
                >
                  Message
                </button>
              </div>
            </div>
          </div>

          {/* Cleaner card */}
          <div className="overflow-hidden rounded-xl border border-border">
            {/* Coloured header */}
            <div className="bg-brand-green p-5 text-white">
              <div className="flex items-center gap-3">
                {/* <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-xl">
                  🧹
                </span> */}
                <div>
                  <p className="font-semibold leading-tight">Maria S.</p>
                  <p className="text-xs text-white/60">maria@cleannow.de</p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-medium">
                  ★ 4.9
                </span>
                <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-medium">
                  127 jobs
                </span>
              </div>
            </div>
            {/* White body */}
            <div className="bg-surface p-5">
              <dl className="divide-y divide-border text-sm">
                <div className="flex items-center justify-between py-3">
                  <span className="text-text-secondary">Commission Rate</span>
                  <span className="font-medium text-text-primary">20%</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-text-secondary">Insurance</span>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-success">
                    Valid
                  </span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-text-secondary">Payout (this job)</span>
                  <span className="font-medium text-text-primary">€87.20</span>
                </div>
              </dl>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  className="flex-1 rounded-lg border border-border py-2 text-sm font-semibold text-text-primary hover:bg-surface-muted"
                >
                  View Profile
                </button>
                <button
                  type="button"
                  className="flex-1 rounded-lg bg-brand-blue py-2 text-sm font-semibold text-white hover:bg-brand-blue-dark"
                >
                  Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  valueClass,
  last,
}: {
  label: string;
  value: string;
  valueClass?: string;
  last?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between py-3 text-sm ${last ? "" : ""}`}
    >
      <span className="text-text-secondary">{label}</span>
      <span className={valueClass ?? "font-medium text-text-primary"}>
        {value}
      </span>
    </div>
  );
}
