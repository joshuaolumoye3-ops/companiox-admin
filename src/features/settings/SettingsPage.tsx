import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { usePlatformSettings, useUpdatePlatformSettings } from "./useSettings";
import type { SettingsPayload } from "./settingsApi";

function SettingsTabs() {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <Link
        to="/settings"
        className="rounded-lg bg-brand-blue px-3 py-2 text-sm font-semibold text-white"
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
        className="rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
      >
        Commission
      </Link>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  muted,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  muted?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={clsx(
          "w-full rounded-lg border border-border px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20",
          muted ? "bg-surface-muted" : "bg-surface",
        )}
        disabled={muted}
      />
    </div>
  );
}

function formatCurrencyInput(value: string | number | null | undefined) {
  const normalized = String(value ?? "").replace(/[^0-9.]/g, "");
  return normalized ? `€${normalized}` : "€0.00";
}

function formatPercentageInput(value: string | number | null | undefined) {
  const normalized = String(value ?? "").replace(/[^0-9]/g, "");
  return normalized ? `${normalized}%` : "0%";
}

function normalizePayoutSchedule(value: string | null | undefined) {
  return String(value ?? "").toLowerCase().includes("all")
    ? "all_time"
    : "weekly";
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
    <div className="flex items-center justify-between gap-4">
      <div className="min-w-0">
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

export function SettingsPage() {
  const {
    data: settings,
    isLoading: isLoadingSettings,
    isError,
    error,
  } = usePlatformSettings();
  const updateMutation = useUpdatePlatformSettings();
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const [platformName, setPlatformName] = useState("CleanNow");
  const [supportEmail, setSupportEmail] = useState("");
  const [supportPhone, setSupportPhone] = useState("");
  const [region, setRegion] = useState("");
  const [currency, setCurrency] = useState("EUR");

  const [expiryTime, setExpiryTime] = useState("15");
  const [maxAdvanceDays, setMaxAdvanceDays] = useState("60");
  const [minLeadTime, setMinLeadTime] = useState("2");
  const [allowRecurring, setAllowRecurring] = useState(true);
  const [allowSameDay, setAllowSameDay] = useState(true);
  const [expressJobSurcharge, setExpressJobSurcharge] = useState(true);
  const [expressJobSurchargeAmount, setExpressJobSurchargeAmount] = useState("15.00");

  const [earlyCancellationWindow, setEarlyCancellationWindow] = useState("24");
  const [earlyCancellationFee, setEarlyCancellationFee] = useState("€0.00");
  const [lateCancellationWindow, setLateCancellationWindow] = useState("6");
  const [lateCancellationFee, setLateCancellationFee] = useState("€20.00");
  const [feeSplitCleaner, setFeeSplitCleaner] = useState("75%");
  const [feeSplitPlatform, setFeeSplitPlatform] = useState("25%");
  const [waiveFirstCancellation, setWaiveFirstCancellation] = useState(true);

  const [payoutSchedule, setPayoutSchedule] = useState("Weekly (every Monday)");
  const [payoutDelay, setPayoutDelay] = useState("24");
  const [minPayoutThreshold, setMinPayoutThreshold] = useState("€10.00");
  const [autoPayoutEnabled, setAutoPayoutEnabled] = useState(true);
  const [requireReviewLarge, setRequireReviewLarge] = useState(false);

  useEffect(() => {
    if (!settings) {
      return;
    }

    setPlatformName(settings.platform_name || "CleanNow");
    setSupportEmail(settings.support_email || "");
    setSupportPhone(settings.support_phone || "");
    setRegion(settings.region || "");
    setCurrency(settings.currency || "EUR");

    setExpiryTime(String(settings.expiry_time_minutes ?? 15));
    setMaxAdvanceDays(String(settings.max_advance_days ?? 60));
    setMinLeadTime(String(settings.min_lead_time_hours ?? 2));
    setAllowRecurring(settings.allow_recurring ?? true);
    setAllowSameDay(settings.allow_same_day ?? true);
    setExpressJobSurcharge(settings.express_job_surcharge ?? true);
    setExpressJobSurchargeAmount(settings.express_job_surcharge_amount || "15.00");

    setEarlyCancellationWindow(
      String(settings.early_cancellation_window_hours ?? settings.free_cancellation_window_hours ?? 24),
    );
    setEarlyCancellationFee(formatCurrencyInput(settings.early_cancellation_fee_amount ?? "0.00"));
    setLateCancellationWindow(String(settings.late_cancellation_window_hours ?? 6));
    setLateCancellationFee(formatCurrencyInput(settings.late_cancellation_fee_amount));
    setFeeSplitCleaner(formatPercentageInput(settings.fee_split_cleaner_percent));
    setFeeSplitPlatform(formatPercentageInput(settings.fee_split_platform_percent));
    setWaiveFirstCancellation(settings.waive_first_cancellation ?? true);

    setPayoutSchedule(normalizePayoutSchedule(settings.payout_schedule));
    setPayoutDelay(String(settings.payout_delay_hours ?? 24));
    setMinPayoutThreshold(formatCurrencyInput(settings.min_payout_threshold_amount));
    setAutoPayoutEnabled(settings.auto_payout_enabled ?? true);
    setRequireReviewLarge(settings.require_review_large_payouts ?? false);
  }, [settings]);

  const handleSaveChanges = async () => {
    try {
      setSaveError(null);
      setSaveSuccess(false);
      const payload: Partial<SettingsPayload> = {
        platform_name: platformName,
        support_email: supportEmail,
        support_phone: supportPhone,
        region: region,
        currency: currency,
        expiry_time_minutes: parseInt(expiryTime, 10) || 15,
        max_advance_days: parseInt(maxAdvanceDays, 10) || 60,
        min_lead_time_hours: parseInt(minLeadTime, 10) || 2,
        allow_recurring: allowRecurring,
        allow_same_day: allowSameDay,
        express_job_surcharge: expressJobSurcharge,
        express_job_surcharge_amount: expressJobSurchargeAmount.replace(/[^0-9.]/g, ""),
        early_cancellation_window_hours: parseInt(earlyCancellationWindow, 10) || 24,
        early_cancellation_fee_amount: earlyCancellationFee.replace(/[^0-9.]/g, ""),
        late_cancellation_window_hours: parseInt(lateCancellationWindow, 10) || 6,
        free_cancellation_window_hours: parseInt(earlyCancellationWindow, 10) || 24,
        late_cancellation_fee_amount: lateCancellationFee.replace(/[^0-9.]/g, ""),
        fee_split_cleaner_percent: feeSplitCleaner.replace(/[^0-9]/g, ""),
        fee_split_platform_percent: feeSplitPlatform.replace(/[^0-9]/g, ""),
        waive_first_cancellation: waiveFirstCancellation,
        payout_schedule: payoutSchedule,
        payout_delay_hours: parseInt(payoutDelay, 10) || 24,
        min_payout_threshold_amount: minPayoutThreshold.replace(/[^0-9.]/g, ""),
        auto_payout_enabled: autoPayoutEnabled,
        require_review_large_payouts: requireReviewLarge,
      };
      const updatedSettings = await updateMutation.mutateAsync(payload);
      setSaveSuccess(true);
      if (updatedSettings) {
        setPlatformName(updatedSettings.platform_name || "CleanNow");
        setSupportEmail(updatedSettings.support_email || "");
        setSupportPhone(updatedSettings.support_phone || "");
        setRegion(updatedSettings.region || "");
        setCurrency(updatedSettings.currency || "EUR");

        setExpiryTime(String(updatedSettings.expiry_time_minutes ?? 15));
        setMaxAdvanceDays(String(updatedSettings.max_advance_days ?? 60));
        setMinLeadTime(String(updatedSettings.min_lead_time_hours ?? 2));
        setAllowRecurring(updatedSettings.allow_recurring ?? true);
        setAllowSameDay(updatedSettings.allow_same_day ?? true);
        setExpressJobSurcharge(updatedSettings.express_job_surcharge ?? true);
        setExpressJobSurchargeAmount(updatedSettings.express_job_surcharge_amount || "15.00");

        setEarlyCancellationWindow(
          String(updatedSettings.early_cancellation_window_hours ?? updatedSettings.free_cancellation_window_hours ?? 24),
        );
        setEarlyCancellationFee(formatCurrencyInput(updatedSettings.early_cancellation_fee_amount ?? "0.00"));
        setLateCancellationWindow(String(updatedSettings.late_cancellation_window_hours ?? 6));
        setLateCancellationFee(formatCurrencyInput(updatedSettings.late_cancellation_fee_amount));
        setFeeSplitCleaner(formatPercentageInput(updatedSettings.fee_split_cleaner_percent));
        setFeeSplitPlatform(formatPercentageInput(updatedSettings.fee_split_platform_percent));
        setWaiveFirstCancellation(updatedSettings.waive_first_cancellation ?? true);

        setPayoutSchedule(normalizePayoutSchedule(updatedSettings.payout_schedule));
        setPayoutDelay(String(updatedSettings.payout_delay_hours ?? 24));
        setMinPayoutThreshold(formatCurrencyInput(updatedSettings.min_payout_threshold_amount));
        setAutoPayoutEnabled(updatedSettings.auto_payout_enabled ?? true);
        setRequireReviewLarge(updatedSettings.require_review_large_payouts ?? false);
      }
      window.setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error) {
      setSaveSuccess(false);
      setSaveError(error instanceof Error ? error.message : "Failed to save settings");
    }
  };

  if (isLoadingSettings) {
    return <div className="text-text-secondary">Loading settings...</div>;
  }

  if (isError) {
    return (
      <div className="rounded-xl border border-danger bg-red-50 p-4 text-sm text-text-primary">
        <p className="font-semibold">Unable to load settings</p>
        <p className="mt-1 text-text-secondary">
          {error instanceof Error ? error.message : "Please try again in a moment."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">Settings</h2>
          <p className="mt-1 text-sm text-text-secondary">
            Configure platform-wide rules and behaviour
          </p>
        </div>
        <SettingsTabs />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="space-y-5">
          {saveSuccess && (
            <div className="rounded-xl border border-success bg-emerald-50 p-4 flex gap-3">
              <div className="text-sm">
                <p className="font-semibold text-text-primary">
                  ✓ Changes saved successfully
                </p>
              </div>
            </div>
          )}
          {saveError && (
            <div className="rounded-xl border border-danger bg-red-50 p-4 flex gap-3">
              <div className="text-sm">
                <p className="font-semibold text-text-primary">Error</p>
                <p className="text-text-secondary">{saveError}</p>
              </div>
            </div>
          )}

          <div className="rounded-xl bg-surface border border-border p-4 md:p-5">
            <h3 className="mb-4 font-semibold text-text-primary">General</h3>
            <div className="space-y-4">
              <Field
                label="Platform Name"
                value={platformName}
                onChange={setPlatformName}
              />
              <Field
                label="Support Email"
                value={supportEmail}
                onChange={setSupportEmail}
              />
              <Field
                label="Support Phone"
                value={supportPhone}
                onChange={setSupportPhone}
              />
              <Field
                label="Operating Region"
                value={region}
                onChange={setRegion}
                muted
              />
              <Field
                label="Default Currency"
                value={currency}
                onChange={setCurrency}
                muted
              />
            </div>
          </div>

          <div className="rounded-xl bg-surface border border-border p-4 md:p-5">
            <h3 className="mb-4 font-semibold text-text-primary">
              Booking Rules
            </h3>
            <div className="space-y-4">
              <Field
                label="Booking Expiry Time (minutes)"
                value={expiryTime}
                onChange={setExpiryTime}
              />
              <Field
                label="Max Advance Booking Days"
                value={maxAdvanceDays}
                onChange={setMaxAdvanceDays}
              />
              <Field
                label="Min Booking Lead Time (hours)"
                value={minLeadTime}
                onChange={setMinLeadTime}
              />
              {/* <Toggle
                label="Allow Recurring Bookings"
                description="Weekly and bi-weekly"
                checked={allowRecurring}
                onChange={setAllowRecurring}
              /> */}
              <Toggle
                label="Allow Same-Day Bookings"
                description="With 2h lead time minimum"
                checked={allowSameDay}
                onChange={setAllowSameDay}
              />
              <Toggle
                label="Express Job Surcharge"
                description="Add the configured amount to same-day bookings"
                checked={expressJobSurcharge}
                onChange={setExpressJobSurcharge}
              />
              <Field
                label="Express Job Surcharge Amount (€)"
                value={expressJobSurchargeAmount}
                onChange={setExpressJobSurchargeAmount}
              />
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-xl bg-surface border border-border p-4 md:p-5">
            <h3 className="mb-4 font-semibold text-text-primary">
              Cancellation Policy
            </h3>
            <div className="space-y-4">
              <Field
                label="Early Cancellation Window (hours)"
                value={earlyCancellationWindow}
                onChange={setEarlyCancellationWindow}
              />
              <Field
                label="Early Cancellation Fee"
                value={earlyCancellationFee}
                onChange={setEarlyCancellationFee}
              />
              <Field
                label="Late Cancellation Window (hours)"
                value={lateCancellationWindow}
                onChange={setLateCancellationWindow}
              />
              <Field
                label="Late Cancellation Fee"
                value={lateCancellationFee}
                onChange={setLateCancellationFee}
              />
              <Field
                label="Fee Split — Cleaner %"
                value={feeSplitCleaner}
                onChange={setFeeSplitCleaner}
              />
              <Field
                label="Fee Split — Platform %"
                value={feeSplitPlatform}
                onChange={setFeeSplitPlatform}
              />
              <Toggle
                label="Waive fee for first cancellation"
                description="Per customer, once only"
                checked={waiveFirstCancellation}
                onChange={setWaiveFirstCancellation}
              />
            </div>
          </div>

          <div className="rounded-xl bg-surface border border-border p-4 md:p-5">
            <h3 className="mb-4 font-semibold text-text-primary">
              Payout Settings
            </h3>
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Payout Schedule
                </label>
                <select
                  value={payoutSchedule}
                  onChange={(e) => setPayoutSchedule(e.target.value)}
                  className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                >
                  <option value="weekly">Weekly (Fri–Sat)</option>
                  <option value="all_time">All time</option>
                </select>
                <p className="mt-1.5 text-xs text-text-muted">
                  Weekly payouts are released on Fridays and Saturdays.
                </p>
              </div>
              <Field
                label="Payout Delay After Job (hours)"
                value={payoutDelay}
                onChange={setPayoutDelay}
              />
              <Field
                label="Minimum Payout Threshold"
                value={minPayoutThreshold}
                onChange={setMinPayoutThreshold}
              />
              <Toggle
                label="Auto-payout enabled"
                description="Automatically trigger on schedule"
                checked={autoPayoutEnabled}
                onChange={setAutoPayoutEnabled}
              />
              <Toggle
                label="Require admin review for large payouts"
                description="Payouts over €500"
                checked={requireReviewLarge}
                onChange={setRequireReviewLarge}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleSaveChanges}
          disabled={updateMutation.isPending}
          className="rounded-lg bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-blue-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {updateMutation.isPending ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
}
