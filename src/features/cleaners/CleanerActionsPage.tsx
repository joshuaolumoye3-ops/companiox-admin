import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ChevronLeft,
  Wallet,
  RefreshCw,
  AlertTriangle,
  Ban,
  Info,
  Loader2,
} from "lucide-react";
import { useCleanerDetail } from "./useCleanerDetail";
import {
  adjustCleanerCommission,
  reassignCleanerJobs,
  suspendCleaner,
  unsuspendCleaner,
  deleteCleaner,
} from "./cleanersApi";

export function CleanerActionsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cleaner, isLoading, error, refetch } = useCleanerDetail(id);

  const [commissionRate, setCommissionRate] = useState("0.20");
  const [commissionReason, setCommissionReason] = useState("");
  const [suspendReason, setSuspendReason] = useState("");
  const [removeReason, setRemoveReason] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  async function handleUpdateCommission() {
    if (!id) return;
    setActionError(null);
    setActionSuccess(null);
    const rate = Number(commissionRate);
    if (!rate || rate <= 0 || rate >= 1) {
      setActionError("Commission rate must be between 0 and 1 (e.g. 0.20 for 20%).");
      return;
    }
    setBusy("commission");
    try {
      await adjustCleanerCommission(id, { rate });
      setActionSuccess("Commission rate updated.");
      refetch();
    } catch (err: any) {
      setActionError(
        err?.response?.data?.message ?? "Failed to update commission.",
      );
    } finally {
      setBusy(null);
    }
  }

  async function handleReassignAll() {
    if (!id) return;
    setActionError(null);
    setActionSuccess(null);
    setBusy("reassign");
    try {
      const res: any = await reassignCleanerJobs(id);
      setActionSuccess(
        `Reassigned ${res?.data?.reassigned_count ?? 0} booking(s).`,
      );
      refetch();
    } catch (err: any) {
      setActionError(
        err?.response?.data?.message ?? "Failed to reassign jobs.",
      );
    } finally {
      setBusy(null);
    }
  }

  async function handleSuspend() {
    if (!id) return;
    setActionError(null);
    setActionSuccess(null);
    if (!suspendReason.trim()) {
      setActionError("Please provide a suspension reason.");
      return;
    }
    setBusy("suspend");
    try {
      await suspendCleaner(id, { reason: suspendReason.trim() });
      setActionSuccess("Cleaner suspended.");
      refetch();
    } catch (err: any) {
      setActionError(
        err?.response?.data?.message ?? "Failed to suspend cleaner.",
      );
    } finally {
      setBusy(null);
    }
  }

  async function handleUnsuspend() {
    if (!id) return;
    setActionError(null);
    setActionSuccess(null);
    setBusy("unsuspend");
    try {
      await unsuspendCleaner(id);
      setActionSuccess("Cleaner reinstated.");
      refetch();
    } catch (err: any) {
      setActionError(
        err?.response?.data?.message ?? "Failed to reinstate cleaner.",
      );
    } finally {
      setBusy(null);
    }
  }

  async function handleRemove() {
    if (!id) return;
    setActionError(null);
    if (!removeReason.trim()) {
      setActionError("Please document a reason before removal.");
      return;
    }
    setBusy("remove");
    try {
      await deleteCleaner(id);
      navigate("/cleaners");
    } catch (err: any) {
      setActionError(
        err?.response?.data?.message ?? "Failed to remove cleaner.",
      );
    } finally {
      setBusy(null);
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 size={28} className="animate-spin text-brand-blue" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
        {error}
      </div>
    );
  }

  if (!cleaner) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm">
        <Link
          to={`/cleaners/${cleaner.id}`}
          className="flex items-center gap-1 text-text-secondary hover:text-text-primary"
        >
          <ChevronLeft size={16} />
          {cleaner.full_name}
        </Link>
        <span className="text-text-muted">/</span>
        <span className="font-semibold text-text-primary">Actions</span>
      </div>

      <div>
        <h2 className="text-xl font-bold text-text-primary">Cleaner Actions</h2>
        <p className="mt-1 text-sm text-text-secondary">
          {cleaner.full_name} · {cleaner.email}
        </p>
      </div>

      {actionError && (
        <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {actionError}
        </div>
      )}
      {actionSuccess && (
        <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-success">
          {actionSuccess}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-xl bg-surface border border-border p-5">
          <h3 className="mb-4 flex items-center gap-2 font-semibold text-text-primary">
            <Wallet size={16} className="text-text-secondary" />
            Adjust Commission
          </h3>

          <div className="flex gap-2 rounded-lg bg-sky-50 p-3 text-sm">
            <Info size={15} className="mt-0.5 shrink-0 text-brand-blue" />
            <p className="text-text-secondary">
              Current: {Math.round(cleaner.commission_rate * 100)}% (
              {cleaner.commission_source}). Changes apply to all future
              bookings.
            </p>
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
              New Commission Rate (0–1)
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              max="0.99"
              value={commissionRate}
              onChange={(e) => setCommissionRate(e.target.value)}
              className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            />
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Reason
            </label>
            <textarea
              value={commissionReason}
              onChange={(e) => setCommissionReason(e.target.value)}
              placeholder="Note reason..."
              rows={2}
              className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            />
          </div>

          <button
            type="button"
            onClick={handleUpdateCommission}
            disabled={busy === "commission"}
            className="mt-4 flex items-center gap-2 rounded-lg bg-brand-blue px-4 py-2 text-sm font-semibold text-white hover:bg-brand-blue-dark disabled:opacity-60"
          >
            {busy === "commission" && (
              <Loader2 size={14} className="animate-spin" />
            )}
            Update Commission
          </button>
        </div>

        <div className="rounded-xl bg-surface border border-border p-5">
          <h3 className="mb-4 flex items-center gap-2 font-semibold text-text-primary">
            <RefreshCw size={16} className="text-text-secondary" />
            Reassign Active Jobs
          </h3>
          <p className="text-sm text-text-secondary">
            {cleaner.full_name} has {cleaner.active_bookings} active booking(s).
            Reassigning moves them back to matching for another cleaner.
          </p>

          <button
            type="button"
            onClick={handleReassignAll}
            disabled={busy === "reassign" || cleaner.active_bookings === 0}
            className="mt-4 flex items-center gap-2 rounded-lg bg-amber-50 px-4 py-2 text-sm font-semibold text-warning hover:bg-amber-100 disabled:opacity-50"
          >
            {busy === "reassign" && (
              <Loader2 size={14} className="animate-spin" />
            )}
            Reassign All Active Jobs
          </button>
        </div>

        <div className="overflow-hidden rounded-xl border border-amber-200">
          <div className="flex items-center gap-2 bg-amber-50 px-5 py-3">
            <AlertTriangle size={16} className="text-warning" />
            <h3 className="font-semibold text-text-primary">
              {cleaner.status === "suspended" ? "Reinstate Account" : "Suspend Account"}
            </h3>
          </div>
          <div className="bg-surface p-5">
            {cleaner.status === "suspended" ? (
              <>
                <p className="text-sm text-text-secondary">
                  This cleaner is currently suspended and cannot accept jobs.
                </p>
                <button
                  type="button"
                  onClick={handleUnsuspend}
                  disabled={busy === "unsuspend"}
                  className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-2 text-sm font-semibold text-success hover:bg-emerald-100 disabled:opacity-60"
                >
                  {busy === "unsuspend" && (
                    <Loader2 size={14} className="animate-spin" />
                  )}
                  Reinstate Cleaner
                </button>
              </>
            ) : (
              <>
                <p className="text-sm text-text-secondary">
                  Cleaner cannot accept new jobs while suspended.
                </p>
                <div className="mt-4">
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
                <button
                  type="button"
                  onClick={handleSuspend}
                  disabled={busy === "suspend"}
                  className="mt-4 flex items-center gap-2 rounded-lg bg-amber-50 px-4 py-2 text-sm font-semibold text-warning hover:bg-amber-100 disabled:opacity-60"
                >
                  {busy === "suspend" && (
                    <Loader2 size={14} className="animate-spin" />
                  )}
                  Suspend
                </button>
              </>
            )}
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-red-200">
          <div className="flex items-center gap-2 bg-red-50 px-5 py-3">
            <Ban size={16} className="text-danger" />
            <h3 className="font-semibold text-text-primary">
              Permanently Remove
            </h3>
          </div>
          <div className="bg-surface p-5">
            <p className="text-sm text-text-secondary">
              Permanently deactivate this cleaner. Cannot be undone if there
              are active bookings.
            </p>

            {cleaner.active_bookings > 0 && (
              <div className="mt-4 flex gap-2 rounded-lg bg-amber-50 p-3 text-sm">
                <AlertTriangle
                  size={15}
                  className="mt-0.5 shrink-0 text-warning"
                />
                <p className="text-text-secondary">
                  {cleaner.active_bookings} active booking(s) must be
                  reassigned or completed before removal.
                </p>
              </div>
            )}

            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Reason
              </label>
              <textarea
                value={removeReason}
                onChange={(e) => setRemoveReason(e.target.value)}
                placeholder="Document reason..."
                rows={2}
                className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>

            <button
              type="button"
              onClick={handleRemove}
              disabled={busy === "remove" || cleaner.active_bookings > 0}
              className="mt-4 flex items-center gap-2 rounded-lg bg-red-100 px-4 py-2 text-sm font-semibold text-danger hover:bg-red-200 disabled:opacity-50"
            >
              {busy === "remove" && (
                <Loader2 size={14} className="animate-spin" />
              )}
              Remove Cleaner
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}