import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AlertTriangle, Check, Loader2 } from "lucide-react";
import { usePageHeaderStore } from "@/store/pageHeaderStore";
import { useCurrencyStore } from "@/store/currencyStore";
import { getCurrencySymbol } from "@/utils/currency";
import { issueBookingRefund, forceCancelBooking } from "./bookingsApi";

export function BookingDisputePage() {
  const { id } = useParams();
  const bookingId = id ?? "";
  const navigate = useNavigate();
  const currency = useCurrencyStore((s) => s.currency);
  const setPageHeader = usePageHeaderStore((s) => s.setPageHeader);
  const clearPageHeader = usePageHeaderStore((s) => s.clearPageHeader);

  const [decision, setDecision] = useState<"refund" | "cancel">("refund");
  const [amount, setAmount] = useState("0");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setPageHeader(
      [
        { label: "Bookings", to: "/bookings" },
        { label: `#${bookingId.slice(0, 8)} — Dispute` },
      ],
      { label: "Disputed", tone: "red" },
    );
    return () => clearPageHeader();
  }, [bookingId, setPageHeader, clearPageHeader]);

  async function handleSubmit() {
    setError(null);
    if (!notes.trim()) {
      setError("Please add resolution notes.");
      return;
    }
    const parsedAmount = Number(amount);
    if (decision === "refund" && (!parsedAmount || parsedAmount <= 0)) {
      setError("Refund amount must be greater than 0.");
      return;
    }

    setIsSubmitting(true);
    try {
      if (decision === "refund") {
        await issueBookingRefund(bookingId, {
          amount: parsedAmount,
          reason: notes.trim(),
        });
      } else {
        await forceCancelBooking(bookingId, {
          reason: notes.trim(),
          refund_amount: parsedAmount || 0,
        });
      }
      navigate(`/bookings/${bookingId}`);
    } catch (err: any) {
      setError(
        err?.response?.data?.message ?? "Failed to submit resolution.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">
            Dispute Resolution
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Booking #{bookingId.slice(0, 8)}
          </p>
        </div>
      </div>

      <div className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
        <AlertTriangle size={18} className="mt-0.5 shrink-0 text-danger" />
        <div className="text-sm">
          <p className="font-semibold text-text-primary">
            Active Dispute — Payment Held
          </p>
          <p className="mt-1 text-text-secondary">
            Payment will not be released until this is resolved.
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
          Admin Resolution
        </h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Decision
            </label>
            <select
              value={decision}
              onChange={(e) => setDecision(e.target.value as "refund" | "cancel")}
              className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            >
              <option value="refund">Issue refund (favour customer)</option>
              <option value="cancel">Force cancel booking</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
              {decision === "refund" ? "Refund Amount" : "Refund Amount (optional)"}
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-text-muted">
                {getCurrencySymbol(currency)}
              </span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full rounded-lg border border-border bg-surface px-7 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>
          </div>
        </div>

        <div className="mt-4">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
            Resolution Notes / Reason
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
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-success hover:bg-emerald-100 disabled:opacity-60"
          >
            {isSubmitting ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Check size={16} />
            )}
            Submit Resolution
          </button>
        </div>
      </div>
    </div>
  );
}