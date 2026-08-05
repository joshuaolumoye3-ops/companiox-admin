import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ChevronLeft,
  Info,
  AlertTriangle,
  CheckCircle2,
  Trash2,
  MessageSquare,
  Check,
  Loader2,
  AlertCircle,
} from "lucide-react";
import {
  fetchAdminCustomerById,
  messageAdminCustomer,
  suspendAdminCustomer,
  unsuspendAdminCustomer,
  deleteAdminCustomer,
  type CustomerDetail,
} from "./customersApi";

export function CustomerActionsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState<CustomerDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sendingMessage, setSendingMessage] = useState(false);
  const [messageSent, setMessageSent] = useState(false);
  const [messageError, setMessageError] = useState<string | null>(null);

  const [suspendReason, setSuspendReason] = useState("");
  const [suspending, setSuspending] = useState(false);
  const [suspendError, setSuspendError] = useState<string | null>(null);

  const [unsuspendNotes, setUnsuspendNotes] = useState("");
  const [unsuspending, setUnsuspending] = useState(false);
  const [unsuspendError, setUnsuspendError] = useState<string | null>(null);

  const [deleteReason, setDeleteReason] = useState("");
  const [deleteConfirmed, setDeleteConfirmed] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const loadCustomer = () => {
    if (!id) return;
    setIsLoading(true);
    setLoadError(null);
    fetchAdminCustomerById(id)
      .then(setCustomer)
      .catch((err) =>
        setLoadError(
          err?.response?.data?.message ?? "Failed to load customer.",
        ),
      )
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    loadCustomer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center gap-2 py-20 text-text-secondary">
        <Loader2 size={18} className="animate-spin" />
        Loading customer...
      </div>
    );
  }

  if (loadError || !customer) {
    return (
      <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-danger">
        <AlertCircle size={16} className="shrink-0" />
        {loadError ?? "Customer not found."}
      </div>
    );
  }

  const handleSendMessage = async () => {
    if (!subject.trim() || !message.trim()) return;
    setSendingMessage(true);
    setMessageError(null);
    setMessageSent(false);
    try {
      await messageAdminCustomer(customer.id, {
        title: subject.trim(),
        body: message.trim(),
      });
      setMessageSent(true);
      setSubject("");
      setMessage("");
    } catch (err: any) {
      setMessageError(
        err?.response?.data?.message ?? "Failed to send message.",
      );
    } finally {
      setSendingMessage(false);
    }
  };

  const handleSuspend = async () => {
    if (!suspendReason.trim()) return;
    setSuspending(true);
    setSuspendError(null);
    try {
      await suspendAdminCustomer(customer.id, {
        reason: suspendReason.trim(),
      });
      setSuspendReason("");
      loadCustomer();
    } catch (err: any) {
      setSuspendError(
        err?.response?.data?.message ?? "Failed to suspend customer.",
      );
    } finally {
      setSuspending(false);
    }
  };

  const handleUnsuspend = async () => {
    setUnsuspending(true);
    setUnsuspendError(null);
    try {
      await unsuspendAdminCustomer(customer.id, {
        notes: unsuspendNotes.trim() || undefined,
      });
      setUnsuspendNotes("");
      loadCustomer();
    } catch (err: any) {
      setUnsuspendError(
        err?.response?.data?.message ?? "Failed to unsuspend customer.",
      );
    } finally {
      setUnsuspending(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteConfirmed || !deleteReason.trim()) return;
    setDeleting(true);
    setDeleteError(null);
    try {
      await deleteAdminCustomer(customer.id, { reason: deleteReason.trim() });
      navigate("/customers");
    } catch (err: any) {
      setDeleteError(
        err?.response?.data?.message ?? "Failed to delete customer.",
      );
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm">
        <Link
          to={`/customers/${customer.id}`}
          className="flex items-center gap-1 text-text-secondary hover:text-text-primary"
        >
          <ChevronLeft size={16} />
          {customer.full_name}
        </Link>
        <span className="text-text-muted">/</span>
        <span className="font-semibold text-text-primary">Account Actions</span>
      </div>

      <div>
        <h2 className="text-xl font-bold text-text-primary">
          Customer Actions
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          {customer.full_name} · {customer.email}
        </p>
      </div>

      <div className="rounded-xl border border-border bg-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-semibold text-text-primary">Customer Snapshot</h3>
            <p className="mt-1 text-sm text-text-secondary">
              Phone: {customer.phone || "—"}
            </p>
          </div>
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
              customer.is_active
                ? "bg-emerald-50 text-success"
                : "bg-red-50 text-danger"
            }`}
          >
            {customer.is_active ? "Active" : "Suspended"}
          </span>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <div className="rounded-lg border border-border bg-surface-muted p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">
              Member Since
            </p>
            <p className="mt-1 text-sm font-medium text-text-primary">
              {new Date(customer.created_at).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-surface-muted p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">
              Addresses
            </p>
            <p className="mt-1 text-sm font-medium text-text-primary">
              {(customer.addresses?.length ?? 0).toString()}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-surface-muted p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">
              Payment Methods
            </p>
            <p className="mt-1 text-sm font-medium text-text-primary">
              {(customer.payment_methods?.length ?? 0).toString()}
            </p>
          </div>
        </div>

        {!customer.is_active && customer.suspension_reason ? (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-danger">
            Suspension reason: {customer.suspension_reason}
          </div>
        ) : null}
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
            {messageSent && (
              <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-success">
                <CheckCircle2 size={15} className="shrink-0" />
                Message sent to customer.
              </div>
            )}
            {messageError && (
              <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-danger">
                <AlertCircle size={15} className="shrink-0" />
                {messageError}
              </div>
            )}
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Subject
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Regarding your recent booking..."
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
                placeholder="Write your message..."
                className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>
            <button
              type="button"
              onClick={handleSendMessage}
              disabled={sendingMessage || !subject.trim() || !message.trim()}
              className="flex items-center gap-2 rounded-lg bg-brand-blue px-4 py-2 text-sm font-semibold text-white hover:bg-brand-blue-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {sendingMessage && <Loader2 size={14} className="animate-spin" />}
              Send Message
            </button>
          </div>
        </div>

        {customer.is_active ? (
          <div className="overflow-hidden rounded-xl border border-amber-200">
            <div className="flex items-center gap-2 bg-amber-50 px-5 py-3">
              <AlertTriangle size={16} className="text-warning" />
              <h3 className="font-semibold text-text-primary">
                Suspend Account
              </h3>
            </div>
            <div className="bg-surface p-5">
              <p className="text-sm text-text-secondary">
                Temporarily disable the customer's account. They will not be
                able to log in or make bookings. Existing confirmed bookings
                will not be affected.
              </p>
              {suspendError && (
                <div className="mt-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-danger">
                  <AlertCircle size={15} className="shrink-0" />
                  {suspendError}
                </div>
              )}
              <div className="mt-4">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Reason
                </label>
                <input
                  type="text"
                  value={suspendReason}
                  onChange={(e) => setSuspendReason(e.target.value)}
                  placeholder="Suspected fraud, policy violation..."
                  className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                />
              </div>
              <button
                type="button"
                onClick={handleSuspend}
                disabled={suspending || !suspendReason.trim()}
                className="mt-4 flex items-center gap-2 rounded-lg bg-amber-50 px-4 py-2 text-sm font-semibold text-warning hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {suspending ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <AlertTriangle size={15} />
                )}
                Suspend Account
              </button>
            </div>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-emerald-200">
            <div className="flex items-center gap-2 bg-emerald-50 px-5 py-3">
              <CheckCircle2 size={16} className="text-success" />
              <h3 className="font-semibold text-text-primary">
                Reinstate Account
              </h3>
            </div>
            <div className="bg-surface p-5">
              <p className="text-sm text-text-secondary">
                This account is currently suspended. Reinstating restores the
                customer's ability to log in and make bookings.
              </p>
              {unsuspendError && (
                <div className="mt-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-danger">
                  <AlertCircle size={15} className="shrink-0" />
                  {unsuspendError}
                </div>
              )}
              <div className="mt-4">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Notes (optional)
                </label>
                <input
                  type="text"
                  value={unsuspendNotes}
                  onChange={(e) => setUnsuspendNotes(e.target.value)}
                  placeholder="Reason for reinstatement..."
                  className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                />
              </div>
              <button
                type="button"
                onClick={handleUnsuspend}
                disabled={unsuspending}
                className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-2 text-sm font-semibold text-success hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {unsuspending ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <CheckCircle2 size={15} />
                )}
                Reinstate Account
              </button>
            </div>
          </div>
        )}

        <div className="overflow-hidden rounded-xl border border-red-200">
          <div className="flex items-center gap-2 bg-red-50 px-5 py-3">
            <Trash2 size={16} className="text-danger" />
            <h3 className="font-semibold text-text-primary">
              Delete Account (GDPR)
            </h3>
          </div>
          <div className="bg-surface p-5">
            <p className="text-sm text-text-secondary">
              Permanently delete all personal data in compliance with GDPR
              Art. 17. Booking records are anonymised, not deleted. This
              action is irreversible.
            </p>

            {deleteError && (
              <div className="mt-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-danger">
                <AlertCircle size={15} className="shrink-0" />
                {deleteError}
              </div>
            )}

            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Reason for Deletion
              </label>
              <textarea
                value={deleteReason}
                onChange={(e) => setDeleteReason(e.target.value)}
                placeholder="Detail the reason for deletion..."
                rows={3}
                className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>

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
                I understand this cannot be undone and all personal data will
                be permanently erased
              </span>
            </button>

            <button
              type="button"
              onClick={handleDelete}
              disabled={!deleteConfirmed || !deleteReason.trim() || deleting}
              className="mt-4 flex items-center gap-2 rounded-lg bg-surface-muted px-4 py-2 text-sm font-semibold text-text-secondary disabled:cursor-not-allowed disabled:opacity-60 enabled:hover:bg-red-100 enabled:hover:text-danger"
            >
              {deleting ? (
                <Loader2 size={15} className="animate-spin" />
              ) : (
                <Trash2 size={15} />
              )}
              Delete Account Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}