import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import clsx from "clsx";
import { AlertTriangle, Check, Loader2 } from "lucide-react";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";
import { usePageHeaderStore } from "@/store/pageHeaderStore";
import { overrideBookingStatus } from "./bookingsApi";

type StatusOption = {
  key: string;
  label: string;
  tone: StatusTone;
  description: string;
};

const STATUS_OPTIONS: StatusOption[] = [
  {
    key: "PENDING",
    label: "Pending Payment",
    tone: "amber",
    description: "Awaiting customer payment",
  },
  {
    key: "CONFIRMED",
    label: "Confirmed",
    tone: "blue",
    description: "Paid and cleaner assigned",
  },
  {
    key: "COMPLETED",
    label: "Completed",
    tone: "green",
    description: "Job done, release payment",
  },
  {
    key: "CANCELLED",
    label: "Cancelled",
    tone: "red",
    description: "Cancel and trigger refund",
  },
];

export function BookingOverridePage() {
  const { id } = useParams();
  const bookingId = id ?? "";
  const navigate = useNavigate();
  const setPageHeader = usePageHeaderStore((s) => s.setPageHeader);
  const clearPageHeader = usePageHeaderStore((s) => s.clearPageHeader);

  const [selected, setSelected] = useState("COMPLETED");
  const [reason, setReason] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setPageHeader([
      { label: `Booking #${bookingId.slice(0, 8)}`, to: `/bookings/${bookingId}` },
      { label: "Override Status" },
    ]);
    return () => clearPageHeader();
  }, [bookingId, setPageHeader, clearPageHeader]);

  // const selectedOption = STATUS_OPTIONS.find((o) => o.key === selected)!;

  async function handleApply() {
    setError(null);
    if (!reason.trim()) {
      setError("Please provide a reason for this override.");
      return;
    }
    setIsSubmitting(true);
    try {
      await overrideBookingStatus(bookingId, {
        new_status: selected,
        reason: reason.trim(),
      });
      navigate(`/bookings/${bookingId}`);
    } catch (err: any) {
      setError(
        err?.response?.data?.message ?? "Failed to override booking status.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-text-primary">
          Override Booking Status
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          Manually change the status for booking #{bookingId.slice(0, 8)}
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

        {error && (
          <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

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

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleApply}
            disabled={isSubmitting}
            className="flex items-center gap-2 rounded-lg bg-emerald-100 px-6 py-2.5 text-sm font-semibold text-success hover:bg-emerald-200 disabled:opacity-60"
          >
            {isSubmitting ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Check size={16} />
            )}
            Apply Override
          </button>
          <Link
            to={`/bookings/${bookingId}`}
            className="rounded-lg border border-border bg-surface px-6 py-2.5 text-sm font-semibold text-text-secondary hover:bg-surface-muted"
          >
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
}