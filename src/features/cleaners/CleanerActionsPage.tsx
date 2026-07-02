import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ChevronLeft,
  Wallet,
  RefreshCw,
  AlertTriangle,
  Ban,
  Info,
} from "lucide-react";

const UPCOMING_JOBS = [
  { id: "#KM-1300", date: "8 Jun" },
  { id: "#KM-1298", date: "9 Jun" },
  { id: "#KM-1295", date: "10 Jun" },
];

export function CleanerActionsPage() {
  const { slug } = useParams();
  const cleanerSlug = slug ?? "maria-s";

  const [commissionRate, setCommissionRate] = useState("20% — Standard");
  const [commissionReason, setCommissionReason] = useState("");
  const [suspendDuration, setSuspendDuration] = useState("3 days");
  const [suspendReason, setSuspendReason] = useState("No-show");
  const [removeReason, setRemoveReason] = useState("");

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm">
        <Link
          to={`/cleaners/${cleanerSlug}`}
          className="flex items-center gap-1 text-text-secondary hover:text-text-primary"
        >
          <ChevronLeft size={16} />
          Maria S.
        </Link>
        <span className="text-text-muted">/</span>
        <span className="font-semibold text-text-primary">Actions</span>
      </div>

      <div>
        <h2 className="text-xl font-bold text-text-primary">Cleaner Actions</h2>
        <p className="mt-1 text-sm text-text-secondary">
          Maria S. · maria@cleannow.de
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-xl bg-surface border border-border p-5">
          <h3 className="mb-4 flex items-center gap-2 font-semibold text-text-primary">
            <Wallet size={16} className="text-text-secondary" />
            Adjust Commission
          </h3>

          <div className="flex gap-2 rounded-lg bg-sky-50 p-3 text-sm">
            <Info size={15} className="mt-0.5 shrink-0 text-brand-blue" />
            <p className="text-text-secondary">
              Current: 20%. Changes apply to all future bookings.
            </p>
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
              New Commission Rate
            </label>
            <select
              value={commissionRate}
              onChange={(e) => setCommissionRate(e.target.value)}
              className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            >
              <option>20% — Standard</option>
              <option>15% — Preferred Partner</option>
              <option>25% — New Cleaner</option>
            </select>
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Reason
            </label>
            <textarea
              value={commissionReason}
              onChange={(e) => setCommissionReason(e.target.value)}
              placeholder="Note reason..."
              rows={2}
              className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            />
          </div>

          <button
            type="button"
            className="mt-4 rounded-lg bg-brand-blue px-4 py-2 text-sm font-semibold text-white hover:bg-brand-blue-dark"
          >
            Update Commission
          </button>
        </div>

        <div className="rounded-xl bg-surface border border-border p-5">
          <h3 className="mb-4 flex items-center gap-2 font-semibold text-text-primary">
            <RefreshCw size={16} className="text-text-secondary" />
            Reassign Upcoming Jobs
          </h3>
          <p className="text-sm text-text-secondary">
            Maria has 3 upcoming confirmed jobs. Reassign to another available
            cleaner.
          </p>

          <div className="mt-4 space-y-2.5">
            {UPCOMING_JOBS.map((j) => (
              <div
                key={j.id}
                className="flex items-center justify-between rounded-lg bg-surface-muted px-3 py-2.5"
              >
                <span className="text-sm font-medium text-text-primary">
                  {j.id} · {j.date}
                </span>
                <button
                  type="button"
                  className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-text-secondary hover:bg-surface"
                >
                  Reassign
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="mt-4 rounded-lg bg-amber-50 px-4 py-2 text-sm font-semibold text-warning hover:bg-amber-100"
          >
            Reassign All 3
          </button>
        </div>

        <div className="overflow-hidden rounded-xl border border-amber-200">
          <div className="flex items-center gap-2 bg-amber-50 px-5 py-3">
            <AlertTriangle size={16} className="text-warning" />
            <h3 className="font-semibold text-text-primary">Suspend Account</h3>
          </div>
          <div className="bg-surface p-5">
            <p className="text-sm text-text-secondary">
              Cleaner cannot accept new jobs while suspended.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Duration
                </label>
                <input
                  type="text"
                  value={suspendDuration}
                  onChange={(e) => setSuspendDuration(e.target.value)}
                  className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Reason
                </label>
                <input
                  type="text"
                  value={suspendReason}
                  onChange={(e) => setSuspendReason(e.target.value)}
                  className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                />
              </div>
            </div>
            <button
              type="button"
              className="mt-4 flex items-center gap-2 rounded-lg bg-amber-50 px-4 py-2 text-sm font-semibold text-warning hover:bg-amber-100"
            >
              <AlertTriangle size={15} />
              Suspend
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-red-200">
          <div className="flex items-center gap-2 bg-red-50 px-5 py-3">
            <Ban size={16} className="text-danger" />
            <h3 className="font-semibold text-text-primary">
              Permanently Remove
            </h3>
          </div>
          <div className="bg-surface p-5">
            <p className="text-sm text-text-secondary">
              Permanently deactivate this cleaner. Settle all pending payouts
              first.
            </p>

            <div className="mt-4 flex gap-2 rounded-lg bg-amber-50 p-3 text-sm">
              <AlertTriangle
                size={15}
                className="mt-0.5 shrink-0 text-warning"
              />
              <p className="text-text-secondary">
                Pending payout: €384.00. Must be settled before removal.
              </p>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Reason
              </label>
              <textarea
                value={removeReason}
                onChange={(e) => setRemoveReason(e.target.value)}
                placeholder="Document reason..."
                rows={2}
                className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>

            <button
              type="button"
              className="mt-4 flex items-center gap-2 rounded-lg bg-red-100 px-4 py-2 text-sm font-semibold text-danger hover:bg-red-200"
            >
              <Ban size={15} />
              Remove Cleaner
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
