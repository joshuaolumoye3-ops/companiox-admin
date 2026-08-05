import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { AlertTriangle, CheckCircle2, LoaderCircle } from "lucide-react";
import {
  useCommissionSettings,
  useUpdateCommissionSettings,
} from "./useCommissionSettings";
import { useUpdatePlatformSettings } from "./useSettings";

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

  const [standardCommissionRate, setStandardCommissionRate] = useState("0.20");
  const [loyalCommissionRate, setLoyalCommissionRate] = useState("0.15");
  const [topCommissionRate, setTopCommissionRate] = useState("0.10");

  const [loyalMinJobs, setLoyalMinJobs] = useState("50");
  const [topMinJobs, setTopMinJobs] = useState("100");
  const [topMinRating, setTopMinRating] = useState("4.8");

  const [autoUpgrade, setAutoUpgrade] = useState(true);
  const [notifyOnTierChange, setNotifyOnTierChange] = useState(true);
  const [feedback, setFeedback] = useState<{
    tone: "success" | "error";
    message: string;
  } | null>(null);

  const { data, isLoading, isError, error, refetch } = useCommissionSettings();
  const updateCommission = useUpdateCommissionSettings();
  const updatePlatformSettings = useUpdatePlatformSettings();

  useEffect(() => {
    if (data?.current_default?.rate != null) {
      const value = Number(data.current_default.rate * 100);
      setStandardRate(Number.isFinite(value) ? value.toFixed(2) : "20");
    }

    if (data?.tier_settings) {
      setLoyalMinJobs(
        data.tier_settings.loyal_provider_min_jobs?.toString() ?? "50",
      );
      setTopMinJobs(data.tier_settings.top_provider_min_jobs?.toString() ?? "100");
      setTopMinRating(
        data.tier_settings.top_provider_min_rating?.toString() ?? "4.8",
      );
      setAutoUpgrade(data.tier_settings.auto_upgrade_cleaners ?? true);
      setNotifyOnTierChange(
        data.tier_settings.notify_cleaner_tier_change ?? true,
      );
      setStandardCommissionRate(
        (data.tier_settings.standard_commission_rate ?? 0.2).toString(),
      );
      setLoyalCommissionRate(
        (data.tier_settings.loyal_provider_commission_rate ?? 0.15).toString(),
      );
      setTopCommissionRate(
        (data.tier_settings.top_provider_commission_rate ?? 0.1).toString(),
      );
    }
  }, [data?.current_default?.rate, data?.tier_settings]);

  useEffect(() => {
    if (isError) {
      setFeedback({
        tone: "error",
        message:
          error instanceof Error
            ? error.message
            : "Unable to load current commission settings.",
      });
    }
  }, [error, isError]);

  const handleSave = async () => {
    const parsedValue = Number(standardRate);
    const parsedLoyalMinJobs = Number(loyalMinJobs);
    const parsedTopMinJobs = Number(topMinJobs);
    const parsedTopMinRating = Number(topMinRating);
    const parsedStandardCommissionRate = Number(standardCommissionRate);
    const parsedLoyalCommissionRate = Number(loyalCommissionRate);
    const parsedTopCommissionRate = Number(topCommissionRate);

    if (!Number.isFinite(parsedValue) || parsedValue < 0 || parsedValue >= 100) {
      setFeedback({
        tone: "error",
        message: "Please enter a rate between 0 and 99.99%.",
      });
      return;
    }

    if (!Number.isFinite(parsedStandardCommissionRate) || parsedStandardCommissionRate < 0 || parsedStandardCommissionRate > 1) {
      setFeedback({
        tone: "error",
        message: "Standard commission rate must be between 0 and 1.",
      });
      return;
    }

    if (!Number.isFinite(parsedLoyalCommissionRate) || parsedLoyalCommissionRate < 0 || parsedLoyalCommissionRate > 1) {
      setFeedback({
        tone: "error",
        message: "Loyal provider commission rate must be between 0 and 1.",
      });
      return;
    }

    if (!Number.isFinite(parsedTopCommissionRate) || parsedTopCommissionRate < 0 || parsedTopCommissionRate > 1) {
      setFeedback({
        tone: "error",
        message: "Top provider commission rate must be between 0 and 1.",
      });
      return;
    }

    if (!Number.isFinite(parsedLoyalMinJobs) || parsedLoyalMinJobs < 0) {
      setFeedback({
        tone: "error",
        message: "Please enter a valid loyal provider minimum job count.",
      });
      return;
    }

    if (!Number.isFinite(parsedTopMinJobs) || parsedTopMinJobs < 0) {
      setFeedback({
        tone: "error",
        message: "Please enter a valid top provider minimum job count.",
      });
      return;
    }

    if (!Number.isFinite(parsedTopMinRating) || parsedTopMinRating < 0) {
      setFeedback({
        tone: "error",
        message: "Please enter a valid top provider minimum rating.",
      });
      return;
    }

    try {
      await Promise.all([
        updateCommission.mutateAsync({
          rate: parsedValue / 100,
          tierName: "standard",
          loyalProviderMinJobs: parsedLoyalMinJobs,
          topProviderMinJobs: parsedTopMinJobs,
          topProviderMinRating: parsedTopMinRating,
          autoUpgradeCleaners: autoUpgrade,
          notifyCleanerTierChange: notifyOnTierChange,
          standardCommissionRate: parsedStandardCommissionRate,
          loyalProviderCommissionRate: parsedLoyalCommissionRate,
          topProviderCommissionRate: parsedTopCommissionRate,
        }),
        updatePlatformSettings.mutateAsync({
          loyal_provider_min_jobs: parsedLoyalMinJobs,
          top_provider_min_jobs: parsedTopMinJobs,
          top_provider_min_rating: parsedTopMinRating,
          auto_upgrade_cleaners: autoUpgrade,
          notify_cleaner_tier_change: notifyOnTierChange,
          standard_commission_rate: parsedStandardCommissionRate,
          loyal_provider_commission_rate: parsedLoyalCommissionRate,
          top_provider_commission_rate: parsedTopCommissionRate,
        }),
      ]);

      await refetch();

      setFeedback({
        tone: "success",
        message: "Commission defaults and tier rules updated successfully.",
      });
    } catch (err) {
      setFeedback({
        tone: "error",
        message:
          err instanceof Error
            ? err.message
            : "Unable to save the commission settings right now.",
      });
    }
  };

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

      {feedback ? (
        <div
          className={clsx(
            "flex items-start gap-3 rounded-lg border p-4 text-sm",
            feedback.tone === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-red-200 bg-red-50 text-red-700",
          )}
        >
          {feedback.tone === "success" ? (
            <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
          ) : (
            <AlertTriangle size={18} className="mt-0.5 shrink-0" />
          )}
          <p>{feedback.message}</p>
        </div>
      ) : null}

      {isLoading ? (
        <div className="flex items-center gap-2 rounded-lg border border-border bg-surface p-4 text-sm text-text-secondary">
          <LoaderCircle size={16} className="animate-spin" />
          <span>Loading current commission settings…</span>
        </div>
      ) : null}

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
              type="number"
              min="0"
              max="100"
              step="0.01"
              value={standardRate}
              onChange={(e) => setStandardRate(e.target.value)}
              className="w-full rounded-lg border border-brand-blue px-3 py-2.5 text-sm text-text-primary outline-none focus:ring-2 focus:ring-brand-blue/20"
            />
            <label className="mb-1.5 mt-3 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Commission Rate (decimal 0-1)
            </label>
            <input
              type="number"
              min="0"
              max="1"
              step="0.01"
              value={standardCommissionRate}
              onChange={(e) => setStandardCommissionRate(e.target.value)}
              className="w-full rounded-lg border border-border px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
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
            <label className="mb-1.5 mt-3 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Commission Rate (decimal 0-1)
            </label>
            <input
              type="number"
              min="0"
              max="1"
              step="0.01"
              value={loyalCommissionRate}
              onChange={(e) => setLoyalCommissionRate(e.target.value)}
              className="w-full rounded-lg border border-border px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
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
            <label className="mb-1.5 mt-3 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Commission Rate (decimal 0-1)
            </label>
            <input
              type="number"
              min="0"
              max="1"
              step="0.01"
              value={topCommissionRate}
              onChange={(e) => setTopCommissionRate(e.target.value)}
              className="w-full rounded-lg border border-border px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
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
          onClick={handleSave}
          disabled={updateCommission.isPending || updatePlatformSettings.isPending}
          className="flex items-center gap-2 rounded-lg bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-blue-dark disabled:cursor-not-allowed disabled:opacity-70"
        >
          {updateCommission.isPending || updatePlatformSettings.isPending ? (
            <>
              <LoaderCircle size={16} className="animate-spin" />
              Saving…
            </>
          ) : (
            "Save Changes"
          )}
        </button>
      </div>
    </div>
  );
}
