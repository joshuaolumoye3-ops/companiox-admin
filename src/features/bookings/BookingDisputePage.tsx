import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  AlertTriangle,
  Users,
  Sparkles,
  Camera,
  ClipboardList,
  Timer,
  Check,
} from "lucide-react";
import { usePageHeaderStore } from "@/store/pageHeaderStore";

export function BookingDisputePage() {
  const { id } = useParams();
  const bookingId = id ?? "KM-1281";
  const setPageHeader = usePageHeaderStore((s) => s.setPageHeader);
  const clearPageHeader = usePageHeaderStore((s) => s.clearPageHeader);

  const [decision, setDecision] = useState("Favour customer — full refund");
  const [refundAmount, setRefundAmount] = useState("29.50");
  const [notes, setNotes] = useState(
    "Evidence reviewed. Timer logs confirm 1h 50min. Partial refund for uncleaned bathroom area (approx 25% of service). Refund €14.75 to customer, release €44.25 to cleaner.",
  );

  useEffect(() => {
    setPageHeader(
      [
        { label: "Bookings", to: "/bookings" },
        { label: `#${bookingId} — Dispute` },
      ],
      { label: "Disputed", tone: "red" },
    );
    return () => clearPageHeader();
  }, [bookingId, setPageHeader, clearPageHeader]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">
            Dispute Resolution
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Booking #{bookingId} · Window Cleaning · €59.00
          </p>
        </div>

        <button
          type="button"
          className="flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-2 text-sm font-semibold text-success hover:bg-emerald-100"
        >
          <Check size={16} />
          Resolve Dispute
        </button>
      </div>

      <div className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
        <AlertTriangle size={18} className="mt-0.5 shrink-0 text-danger" />
        <div className="text-sm">
          <p className="font-semibold text-text-primary">
            Active Dispute — Payment Held
          </p>
          <p className="mt-1 text-text-secondary">
            €59.00 is currently held pending resolution. Opened by customer Marc
            D. on 4 June 2025. Payment will not be released until this is
            resolved.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="overflow-hidden rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 bg-red-50 px-5 py-3">
            <Users size={16} className="text-danger" />
            <h3 className="font-semibold text-text-primary">
              Customer's Claim
            </h3>
          </div>
          <div className="p-5">
            <div className="flex items-center gap-2.5">
              {/* <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-sky text-sm">
                🙂
              </span> */}
              <p className="text-sm font-semibold text-text-primary">Marc D.</p>
            </div>
            <p className="mt-3 rounded-lg bg-surface-muted p-3 text-sm text-text-secondary">
              "The cleaner only spent 45 minutes but I was charged for a 2-hour
              job. Several areas were not cleaned including the bathroom tiles.
              I have photos as evidence."
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-text-muted">
              Evidence submitted:
            </p>
            <div className="mt-2 flex gap-2">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-muted"
                >
                  <Camera size={16} className="text-text-secondary" />
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 bg-sky-50 px-5 py-3">
            <Sparkles size={16} className="text-brand-blue" />
            <h3 className="font-semibold text-text-primary">
              Cleaner's Response
            </h3>
          </div>
          <div className="p-5">
            <div className="flex items-center gap-2.5">
              {/* <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-sky text-sm">
                🧹
              </span> */}
              <p className="text-sm font-semibold text-text-primary">Hans P.</p>
            </div>
            <p className="mt-3 rounded-lg bg-surface-muted p-3 text-sm text-text-secondary">
              "I completed all items on the checklist and spent 1h 50min. The
              in-app timer shows my check-in and check-out. The customer
              requested I skip the bathroom tiles as he had personal items
              there."
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-text-muted">
              Evidence submitted:
            </p>
            <div className="mt-2 flex gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-muted">
                <ClipboardList size={16} className="text-text-secondary" />
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-muted">
                <Timer size={16} className="text-text-secondary" />
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-surface border border-border p-5">
        <h3 className="mb-4 font-semibold text-text-primary">
          Admin Resolution
        </h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Decision
            </label>
            <select
              value={decision}
              onChange={(e) => setDecision(e.target.value)}
              className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            >
              <option>Favour customer — full refund</option>
              <option>Favour customer — partial refund</option>
              <option>Favour cleaner — release full payment</option>
              <option>Split resolution</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Refund Amount
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-text-muted">
                €
              </span>
              <input
                type="text"
                value={refundAmount}
                onChange={(e) => setRefundAmount(e.target.value)}
                className="w-full rounded-lg border border-border bg-surface px-7 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>
          </div>
        </div>

        <div className="mt-4">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
            Resolution Notes (internal)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-success hover:bg-emerald-100"
          >
            <Check size={16} />
            Submit Resolution
          </button>
          <button
            type="button"
            className="rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-text-secondary hover:bg-surface-muted"
          >
            Request More Evidence
          </button>
          <button
            type="button"
            className="rounded-lg bg-red-50 px-4 py-2.5 text-sm font-semibold text-danger hover:bg-red-100"
          >
            Escalate to Management
          </button>
        </div>
      </div>
    </div>
  );
}
