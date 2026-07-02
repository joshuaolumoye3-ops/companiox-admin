import { Link, useParams } from "react-router-dom";
import { ChevronLeft, ExternalLink, Wallet, Lock, Undo2 } from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";

export function TransactionDetailPage() {
  const { id } = useParams();
  const stripeId = id ?? "pi_3PqX8A2eZvKYIo2C";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm">
          <Link
            to="/transactions"
            className="flex items-center gap-1 text-text-secondary hover:text-text-primary"
          >
            <ChevronLeft size={16} />
            Transactions
          </Link>
          <span className="text-text-muted">/</span>
          <span className="font-mono font-semibold text-text-primary">
            {stripeId}
          </span>
        </div>

        <a
          href={`https://dashboard.stripe.com/payments/${stripeId}`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
        >
          View in Stripe
          <ExternalLink size={14} />
        </a>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-5">
          <div className="rounded-xl bg-surface border border-border p-5">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <h3 className="font-semibold text-text-primary">
                Transaction Summary
              </h3>
              <StatusBadge label="Payment Held" tone="amber" />
            </div>

            <div className="mt-6 text-center">
              <p className="text-xs uppercase tracking-wide text-text-muted">
                Total Amount
              </p>
              <p className="mt-1 text-4xl font-bold text-text-primary">
                €109.00
              </p>
              <p className="mt-1 text-sm text-text-muted">
                5 June 2025 at 09:16
              </p>
            </div>

            <dl className="mt-6 divide-y divide-border border-t border-border">
              <Row label="Stripe Payment ID" value={stripeId} mono />
              <Row label="Payment Method" value="💳 Visa ending 4321" />
              <Row label="Currency" value="EUR" />
              <Row label="Stripe Fee" value="€3.47" />
              <RowLink
                label="Booking Reference"
                value="#KM-1284"
                to="/bookings/KM-1284"
              />
            </dl>
          </div>

          <div className="rounded-xl bg-surface border border-border p-5">
            <h3 className="mb-4 border-b border-border pb-4 font-semibold text-text-primary">
              Fund Distribution
            </h3>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between rounded-lg bg-surface-muted px-4 py-3 text-sm">
                <span className="text-text-secondary">Customer paid</span>
                <span className="font-semibold text-text-primary">€109.00</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-emerald-50 px-4 py-3 text-sm">
                <span className="text-text-secondary">Commission (20%)</span>
                <span className="font-semibold text-success">€21.80</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-sky-50 px-4 py-3 text-sm">
                <span className="text-text-secondary">
                  Cleaner payout (held)
                </span>
                <span className="font-semibold text-brand-blue">€87.20</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-xl bg-surface border border-border p-5">
            <h3 className="mb-4 border-b border-border pb-4 font-semibold text-text-primary">
              Customer
            </h3>
            <dl className="divide-y divide-border text-sm">
              <div className="flex items-center justify-between py-2.5 first:pt-0">
                <span className="text-text-secondary">Name</span>
                <span className="font-medium text-text-primary">
                  Sarah Mueller
                </span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-text-secondary">Email</span>
                <span className="font-medium text-text-primary">
                  sarah@email.com
                </span>
              </div>
              <div className="flex items-center justify-between py-2.5 last:pb-0">
                <span className="text-text-secondary">Card</span>
                <span className="font-medium text-text-primary">
                  Visa •••• 4321
                </span>
              </div>
            </dl>
            <Link
              to="/customers/sarah-mueller"
              className="mt-4 block rounded-lg border border-border py-2 text-center text-sm font-semibold text-text-secondary hover:bg-surface-muted"
            >
              View Customer
            </Link>
          </div>

          <div className="rounded-xl bg-surface border border-border p-5">
            <h3 className="mb-4 border-b border-border pb-4 font-semibold text-text-primary">
              Cleaner
            </h3>
            <dl className="divide-y divide-border text-sm">
              <div className="flex items-center justify-between py-2.5 first:pt-0">
                <span className="text-text-secondary">Name</span>
                <span className="font-medium text-text-primary">Maria S.</span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-text-secondary">Stripe Connect ID</span>
                <span className="font-mono text-xs font-medium text-text-primary">
                  acct_1PqXaBcD
                </span>
              </div>
              <div className="flex items-center justify-between py-2.5 last:pb-0">
                <span className="text-text-secondary">Payout Status</span>
                <StatusBadge label="Held" tone="amber" />
              </div>
            </dl>
            <Link
              to="/cleaners/maria-s"
              className="mt-4 block rounded-lg border border-border py-2 text-center text-sm font-semibold text-text-secondary hover:bg-surface-muted"
            >
              View Cleaner
            </Link>
          </div>

          <div className="rounded-xl bg-surface border border-border p-5">
            <h3 className="mb-4 border-b border-border pb-4 font-semibold text-text-primary">
              Admin Actions
            </h3>
            <div className="space-y-2.5">
              <button
                type="button"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-50 py-2.5 text-sm font-semibold text-success hover:bg-emerald-100"
              >
                <Wallet size={15} />
                Release Payout Now
              </button>
              <button
                type="button"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-amber-50 py-2.5 text-sm font-semibold text-warning hover:bg-amber-100"
              >
                <Lock size={15} />
                Hold Payout
              </button>
              <button
                type="button"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-50 py-2.5 text-sm font-semibold text-danger hover:bg-red-100"
              >
                <Undo2 size={15} />
                Issue Refund
              </button>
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
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-3 text-sm">
      <span className="text-text-secondary">{label}</span>
      <span
        className={
          mono
            ? "font-mono text-xs text-text-primary"
            : "font-medium text-text-primary"
        }
      >
        {value}
      </span>
    </div>
  );
}

function RowLink({
  label,
  value,
  to,
}: {
  label: string;
  value: string;
  to: string;
}) {
  return (
    <div className="flex items-center justify-between py-3 text-sm">
      <span className="text-text-secondary">{label}</span>
      <Link to={to} className="font-medium text-brand-blue hover:underline">
        {value}
      </Link>
    </div>
  );
}
