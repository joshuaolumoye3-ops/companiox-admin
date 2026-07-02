import { useState } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { AlertTriangle } from "lucide-react";

function SettingsTabs() {
  return (
    <div className="flex items-center gap-2">
      <Link
        to="/settings"
        className="rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
      >
        Platform Settings
      </Link>
      <Link
        to="/settings/admins"
        className="rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
      >
        Admin Users
      </Link>
      <Link
        to="/settings/commission"
        className="rounded-lg bg-brand-blue px-3 py-2 text-sm font-semibold text-white"
      >
        Commission
      </Link>
    </div>
  );
}

function Toggle({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-text-primary">{label}</p>
        <p className="text-xs text-text-muted">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={clsx(
          "relative h-6 w-11 shrink-0 rounded-full transition-colors",
          checked ? "bg-brand-blue" : "bg-border",
        )}
      >
        <span
          className={clsx(
            "absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
            checked ? "translate-x-5" : "translate-x-0",
          )}
        />
      </button>
    </div>
  );
}

export function CommissionSettingsPage() {
  const [standardRate, setStandardRate] = useState("20");
  const [loyalRate, setLoyalRate] = useState("15");
  const [topRate, setTopRate] = useState("10");

  const [loyalMinJobs, setLoyalMinJobs] = useState("50");
  const [topMinJobs, setTopMinJobs] = useState("100");
  const [topMinRating, setTopMinRating] = useState("4.8");

  const [autoUpgrade, setAutoUpgrade] = useState(true);
  const [notifyOnTierChange, setNotifyOnTierChange] = useState(true);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">
            Commission Rates
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Configure platform commission tiers for cleaners
          </p>
        </div>
        <SettingsTabs />
      </div>

      <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <AlertTriangle size={18} className="mt-0.5 shrink-0 text-warning" />
        <div className="text-sm">
          <p className="font-semibold text-text-primary">
            Changes affect all future bookings
          </p>
          <p className="mt-1 text-text-secondary">
            Commission rate changes apply to new bookings only. Existing
            confirmed bookings retain the rate at the time of booking.
            Individual cleaner rates can be overridden in their profile.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-t-4 border-brand-blue bg-surface p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-text-primary">Standard Rate</h3>
            <span className="rounded-full bg-sky-50 px-2.5 py-1 text-xs font-semibold text-brand-blue">
              Default
            </span>
          </div>

          <div className="mt-6 border-b border-border pb-6 text-center">
            <p className="text-4xl font-bold text-brand-blue">
              {standardRate}%
            </p>
            <p className="mt-1 text-xs text-text-muted">of booking value</p>
          </div>

          <div className="mt-4 space-y-2 border-b border-border pb-4 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">Applies to</span>
              <span className="font-medium text-text-primary">
                All new cleaners
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">Cleaners on this rate</span>
              <span className="font-semibold text-brand-blue">74</span>
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Rate (%)
            </label>
            <input
              type="text"
              value={standardRate}
              onChange={(e) => setStandardRate(e.target.value)}
              className="w-full rounded-lg border border-brand-blue px-3 py-2.5 text-sm text-text-primary outline-none focus:ring-2 focus:ring-brand-blue/20"
            />
          </div>
        </div>

        <div className="rounded-xl border border-t-4 border-success bg-surface p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-text-primary">
              Loyal Provider Rate
            </h3>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-success">
              50+ jobs
            </span>
          </div>

          <div className="mt-6 border-b border-border pb-6 text-center">
            <p className="text-4xl font-bold text-success">{loyalRate}%</p>
            <p className="mt-1 text-xs text-text-muted">of booking value</p>
          </div>

          <div className="mt-4 space-y-2 border-b border-border pb-4 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">Applies to</span>
              <span className="font-medium text-text-primary">
                50+ jobs completed
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">Cleaners on this rate</span>
              <span className="font-semibold text-success">10</span>
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Rate (%)
            </label>
            <input
              type="text"
              value={loyalRate}
              onChange={(e) => setLoyalRate(e.target.value)}
              className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            />
          </div>
        </div>

        <div className="rounded-xl border border-t-4 border-warning bg-surface p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-text-primary">
              Top Provider Rate
            </h3>
            <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-warning">
              ★ 4.8+ · 100+ jobs
            </span>
          </div>

          <div className="mt-6 border-b border-border pb-6 text-center">
            <p className="text-4xl font-bold text-warning">{topRate}%</p>
            <p className="mt-1 text-xs text-text-muted">of booking value</p>
          </div>

          <div className="mt-4 space-y-2 border-b border-border pb-4 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">Applies to</span>
              <span className="font-medium text-text-primary">
                4.8★ rating + 100 jobs
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">Cleaners on this rate</span>
              <span className="font-semibold text-warning">3</span>
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Rate (%)
            </label>
            <input
              type="text"
              value={topRate}
              onChange={(e) => setTopRate(e.target.value)}
              className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            />
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-surface border border-border p-5">
        <h3 className="mb-4 font-semibold text-text-primary">
          Tier Thresholds
        </h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Loyal Provider — Min Jobs
            </label>
            <input
              type="text"
              value={loyalMinJobs}
              onChange={(e) => setLoyalMinJobs(e.target.value)}
              className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Top Provider — Min Jobs
            </label>
            <input
              type="text"
              value={topMinJobs}
              onChange={(e) => setTopMinJobs(e.target.value)}
              className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Top Provider — Min Rating
            </label>
            <input
              type="text"
              value={topMinRating}
              onChange={(e) => setTopMinRating(e.target.value)}
              className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            />
          </div>
        </div>

        <div className="mt-5 space-y-4">
          <Toggle
            label="Auto-upgrade cleaners when they reach a tier"
            description="Applies automatically at the next weekly check"
            checked={autoUpgrade}
            onChange={setAutoUpgrade}
          />
          <Toggle
            label="Notify cleaner when tier changes"
            description="Send push notification and email"
            checked={notifyOnTierChange}
            onChange={setNotifyOnTierChange}
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          className="rounded-lg bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-blue-dark"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
