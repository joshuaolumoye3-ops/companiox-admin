import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ChevronLeft,
  Info,
  AlertTriangle,
  Ban,
  Trash2,
  MessageSquare,
  Check,
} from "lucide-react";

export function CustomerActionsPage() {
  const { slug } = useParams();
  const customerSlug = slug ?? "sarah-mueller";

  const [subject, setSubject] = useState(
    "Regarding your recent booking #KM-1284",
  );
  const [message, setMessage] = useState(
    "Dear Sarah, we wanted to follow up on your recent booking...",
  );
  const [suspendDuration, setSuspendDuration] = useState("3 days");
  const [suspendReason, setSuspendReason] = useState("Suspected fraud");
  const [banReason, setBanReason] = useState("");
  const [deleteConfirmed, setDeleteConfirmed] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm">
        <Link
          to={`/customers/${customerSlug}`}
          className="flex items-center gap-1 text-text-secondary hover:text-text-primary"
        >
          <ChevronLeft size={16} />
          Sarah Mueller
        </Link>
        <span className="text-text-muted">/</span>
        <span className="font-semibold text-text-primary">Account Actions</span>
      </div>

      <div>
        <h2 className="text-xl font-bold text-text-primary">
          Customer Actions
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          Sarah Mueller · sarah@email.com
        </p>
      </div>

      <div className="max-w-3xl space-y-5">
        <div className="flex gap-3 rounded-xl border border-sky-200 bg-sky-50 p-4">
          <Info size={18} className="mt-0.5 shrink-0 text-brand-blue" />
          <div className="text-sm">
            <p className="font-semibold text-text-primary">
              All actions are logged
            </p>
            <p className="mt-1 text-text-secondary">
              Every action taken on this account is recorded in the audit log
              with the admin's name, timestamp, and reason.
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-surface border border-border p-5">
          <h3 className="mb-4 flex items-center gap-2 font-semibold text-text-primary">
            <MessageSquare size={16} className="text-text-secondary" />
            Send Message to Customer
          </h3>

          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Subject
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Message
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>
            <button
              type="button"
              className="rounded-lg bg-brand-blue px-4 py-2 text-sm font-semibold text-white hover:bg-brand-blue-dark"
            >
              Send Message
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-amber-200">
          <div className="flex items-center gap-2 bg-amber-50 px-5 py-3">
            <AlertTriangle size={16} className="text-warning" />
            <h3 className="font-semibold text-text-primary">Suspend Account</h3>
          </div>
          <div className="bg-surface p-5">
            <p className="text-sm text-text-secondary">
              Temporarily disable the customer's account. They will not be able
              to log in or make bookings. Existing confirmed bookings will not
              be affected.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Suspension Duration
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
              Suspend Account
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-red-200">
          <div className="flex items-center gap-2 bg-red-50 px-5 py-3">
            <Ban size={16} className="text-danger" />
            <h3 className="font-semibold text-text-primary">
              Permanently Ban Account
            </h3>
          </div>
          <div className="bg-surface p-5">
            <p className="text-sm text-text-secondary">
              Permanently block this account. The customer will lose access and
              all future bookings will be cancelled. This is difficult to
              reverse.
            </p>
            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Reason for Ban
              </label>
              <textarea
                value={banReason}
                onChange={(e) => setBanReason(e.target.value)}
                placeholder="Detail the reason for permanent ban..."
                rows={3}
                className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>
            <button
              type="button"
              className="mt-4 flex items-center gap-2 rounded-lg bg-red-100 px-4 py-2 text-sm font-semibold text-danger hover:bg-red-200"
            >
              <Ban size={15} />
              Permanently Ban
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-red-200">
          <div className="flex items-center gap-2 bg-red-50 px-5 py-3">
            <Trash2 size={16} className="text-danger" />
            <h3 className="font-semibold text-text-primary">
              Delete Account (GDPR)
            </h3>
          </div>
          <div className="bg-surface p-5">
            <p className="text-sm text-text-secondary">
              Permanently delete all personal data in compliance with GDPR Art.
              17. Booking records are anonymised, not deleted. This action is
              irreversible.
            </p>

            <button
              type="button"
              onClick={() => setDeleteConfirmed((v) => !v)}
              className="mt-4 flex w-full items-center gap-3 rounded-lg bg-red-50 px-4 py-3 text-left"
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 ${
                  deleteConfirmed
                    ? "border-danger bg-danger"
                    : "border-danger/40 bg-white"
                }`}
              >
                {deleteConfirmed && (
                  <Check size={11} strokeWidth={3} className="text-white" />
                )}
              </span>
              <span className="text-sm font-medium text-danger">
                I understand this cannot be undone and all personal data will be
                permanently erased
              </span>
            </button>

            <button
              type="button"
              disabled={!deleteConfirmed}
              className="mt-4 flex items-center gap-2 rounded-lg bg-surface-muted px-4 py-2 text-sm font-semibold text-text-secondary disabled:cursor-not-allowed disabled:opacity-60 enabled:hover:bg-red-100 enabled:hover:text-danger"
            >
              <Trash2 size={15} />
              Delete Account Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
