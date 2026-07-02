import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import clsx from "clsx";
import { AlertTriangle, ArrowRight, Check } from "lucide-react";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";
import { usePageHeaderStore } from "@/store/pageHeaderStore";

type StatusOption = {
  key: string;
  label: string;
  tone: StatusTone;
  description: string;
};

const STATUS_OPTIONS: StatusOption[] = [
  {
    key: "pending",
    label: "Pending Payment",
    tone: "amber",
    description: "Awaiting customer payment",
  },
  {
    key: "confirmed",
    label: "Confirmed",
    tone: "blue",
    description: "Paid and cleaner assigned",
  },
  {
    key: "completed",
    label: "Completed",
    tone: "green",
    description: "Job done, release payment",
  },
  {
    key: "cancelled",
    label: "Cancelled",
    tone: "red",
    description: "Cancel and trigger refund",
  },
];

export function BookingOverridePage() {
  const { id } = useParams();
  const bookingId = id ?? "KM-1284";
  const setPageHeader = usePageHeaderStore((s) => s.setPageHeader);
  const clearPageHeader = usePageHeaderStore((s) => s.clearPageHeader);

  const [selected, setSelected] = useState("completed");
  const [notifyCustomer, setNotifyCustomer] = useState(true);
  const [notifyCleaner, setNotifyCleaner] = useState(true);
  const [reason, setReason] = useState("");

  useEffect(() => {
    setPageHeader([
      { label: `Booking #${bookingId}`, to: `/bookings/${bookingId}` },
      { label: "Override Status" },
    ]);
    return () => clearPageHeader();
  }, [bookingId, setPageHeader, clearPageHeader]);

  const selectedOption = STATUS_OPTIONS.find((o) => o.key === selected)!;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-text-primary">
          Override Booking Status
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          Manually change the status for booking #{bookingId}
        </p>
      </div>

      <div className="max-w-3xl space-y-5">
        <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <AlertTriangle size={18} className="mt-0.5 shrink-0 text-warning" />
          <div className="text-sm">
            <p className="font-semibold text-text-primary">Admin Override</p>
            <p className="mt-1 text-text-secondary">
              Changing booking status manually will trigger notifications to
              both the customer and the cleaner. This action is logged and
              cannot be undone.
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-surface border border-border p-5">
          <h3 className="mb-4 font-semibold text-text-primary">
            Current State
          </h3>
          <div className="flex items-center gap-4">
            <div className="flex-1 rounded-lg bg-surface-muted p-4">
              <p className="text-xs text-text-muted">Booking Status</p>
              <div className="mt-1.5">
                <StatusBadge label="In Progress" tone="blue" />
              </div>
            </div>
            <ArrowRight size={18} className="shrink-0 text-text-muted" />
            <div className="flex-1 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="text-xs text-text-muted">New Status</p>
              <p className="mt-1.5 font-semibold text-success">
                {selectedOption.label}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-surface border border-border p-5">
          <h3 className="mb-4 font-semibold text-text-primary">
            Set New Status
          </h3>
          <div className="space-y-3">
            {STATUS_OPTIONS.map((opt) => {
              const isSelected = opt.key === selected;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setSelected(opt.key)}
                  className={clsx(
                    "flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left transition-colors",
                    isSelected
                      ? "border-success bg-emerald-50"
                      : "border-border bg-surface hover:bg-surface-muted",
                  )}
                >
                  <span
                    className={clsx(
                      "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2",
                      isSelected
                        ? "border-success bg-success"
                        : "border-border bg-white",
                    )}
                  >
                    {isSelected && (
                      <Check size={11} strokeWidth={3} className="text-white" />
                    )}
                  </span>
                  <StatusBadge label={opt.label} tone={opt.tone} />
                  <span className="text-sm text-text-secondary">
                    {opt.description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
            Reason for Override (required)
          </label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Describe why this status override is necessary..."
            rows={3}
            className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
          />
        </div>

        {/* Notify Parties */}
        <div className="rounded-xl bg-surface border border-border">
          <p className="border-b border-border px-5 py-3 text-xs font-semibold uppercase tracking-wide text-text-secondary">
            Notify Parties
          </p>
          <div className="divide-y divide-border px-5">
            <ToggleRow
              label="Notify customer"
              meta="sarah@email.com"
              checked={notifyCustomer}
              onChange={setNotifyCustomer}
            />
            <ToggleRow
              label="Notify cleaner"
              meta="maria@cleannow.de"
              checked={notifyCleaner}
              onChange={setNotifyCleaner}
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg bg-emerald-100 px-34 py-2.5 text-sm font-semibold text-success hover:bg-emerald-200"
          >
            <Check size={16} />
            Apply Override
          </button>
          <Link
            to={`/bookings/${bookingId}`}
            className="rounded-lg border border-border bg-surface px-40 py-2.5 text-sm font-semibold text-text-secondary hover:bg-surface-muted"
          >
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
}

function ToggleRow({
  label,
  meta,
  checked,
  onChange,
}: {
  label: string;
  meta: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between py-4">
      <div>
        <p className="text-sm font-medium text-text-primary">{label}</p>
        <p className="text-xs text-text-muted">{meta}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={clsx(
          "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors",
          checked ? "bg-brand-blue" : "bg-border",
        )}
      >
        <span
          className={clsx(
            "absolute left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
            checked ? "translate-x-5" : "translate-x-0",
          )}
        />
      </button>
    </div>
  );
}
