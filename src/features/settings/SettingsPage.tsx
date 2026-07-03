import { useState } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";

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
      />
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
  const [platformName, setPlatformName] = useState("CleanNow");
  const [supportEmail, setSupportEmail] = useState("support@cleannow.de");
  const [supportPhone, setSupportPhone] = useState("+49 821 45095341");
  const [region, setRegion] = useState("Augsburg, Germany");
  const [currency, setCurrency] = useState("EUR — Euro");

  const [expiryTime, setExpiryTime] = useState("15");
  const [maxAdvanceDays, setMaxAdvanceDays] = useState("60");
  const [minLeadTime, setMinLeadTime] = useState("2");
  const [allowRecurring, setAllowRecurring] = useState(true);
  const [allowSameDay, setAllowSameDay] = useState(true);
  const [expressJobSurcharge, setExpressJobSurcharge] = useState(true);

  const [freeCancellationWindow, setFreeCancellationWindow] = useState("24");
  const [lateCancellationFee, setLateCancellationFee] = useState("€20.00");
  const [feeSplitCleaner, setFeeSplitCleaner] = useState("75%");
  const [feeSplitPlatform, setFeeSplitPlatform] = useState("25%");
  const [waiveFirstCancellation, setWaiveFirstCancellation] = useState(true);

  const [payoutSchedule, setPayoutSchedule] = useState("Weekly (every Monday)");
  const [payoutDelay, setPayoutDelay] = useState("24");
  const [minPayoutThreshold, setMinPayoutThreshold] = useState("€10.00");
  const [autoPayoutEnabled, setAutoPayoutEnabled] = useState(true);
  const [requireReviewLarge, setRequireReviewLarge] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveChanges = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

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
              <Toggle
                label="Allow Recurring Bookings"
                description="Weekly and bi-weekly"
                checked={allowRecurring}
                onChange={setAllowRecurring}
              />
              <Toggle
                label="Allow Same-Day Bookings"
                description="With 2h lead time minimum"
                checked={allowSameDay}
                onChange={setAllowSameDay}
              />
              <Toggle
                label="Express Job Surcharge"
                description="+€10 for same-day bookings"
                checked={expressJobSurcharge}
                onChange={setExpressJobSurcharge}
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
                label="Free Cancellation Window (hours before)"
                value={freeCancellationWindow}
                onChange={setFreeCancellationWindow}
              />
              <Field
                label="Cancellation Fee — Late (<24h)"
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
              <Field
                label="Payout Schedule"
                value={payoutSchedule}
                onChange={setPayoutSchedule}
              />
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
          className="rounded-lg bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-blue-dark transition-colors"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
