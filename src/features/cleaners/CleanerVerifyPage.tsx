import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ChevronLeft, Check, X, Clock, Loader2 } from "lucide-react";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";
import { DocumentViewerModal } from "@/components/ui/DocumentViewerModal";
import { useCleanerDetail } from "./useCleanerDetail";
import { approveCleaner, rejectCleaner } from "./cleanersApi";
import type { CleanerDocument } from "./cleanersApi";

// function formatDate(dateStr: string) {
//   if (!dateStr || dateStr.startsWith("0001-01-01")) return "—";
//   return new Date(dateStr).toLocaleDateString("en-GB", {
//     day: "numeric",
//     month: "short",
//     year: "numeric",
//   });
// }

const DOC_STATUS_TONE: Record<string, StatusTone> = {
  approved: "green",
  pending: "amber",
  rejected: "red",
};

export function CleanerVerifyPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cleaner, isLoading, error } = useCleanerDetail(id);
  const [viewingDoc, setViewingDoc] = useState<CleanerDocument | null>(null);
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  async function handleApprove() {
    if (!id) return;
    setActionError(null);
    setIsSubmitting(true);
    try {
      await approveCleaner(id);
      navigate(`/cleaners/${id}`);
    } catch (err: any) {
      setActionError(
        err?.response?.data?.message ?? "Failed to approve cleaner.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleReject() {
    if (!id) return;
    if (!notes.trim()) {
      setActionError("Please provide a reason for rejection.");
      return;
    }
    setActionError(null);
    setIsSubmitting(true);
    try {
      await rejectCleaner(id, { reason: notes.trim() });
      navigate(`/cleaners/${id}`);
    } catch (err: any) {
      setActionError(
        err?.response?.data?.message ?? "Failed to reject cleaner.",
      );
    } finally {
      setIsSubmitting(false);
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
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm">
          <Link
            to="/cleaners"
            className="flex items-center gap-1 text-text-secondary hover:text-text-primary"
          >
            <ChevronLeft size={16} />
            Cleaners
          </Link>
          <span className="text-text-muted">/</span>
          <span className="font-semibold text-text-primary">
            Verify: {cleaner.full_name}
          </span>
          <StatusBadge label="Pending" tone="amber" />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleApprove}
            disabled={isSubmitting}
            className="flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-2 text-sm font-semibold text-success hover:bg-emerald-100 disabled:opacity-60"
          >
            {isSubmitting ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <Check size={15} />
            )}
            Approve
          </button>
          <button
            type="button"
            onClick={handleReject}
            disabled={isSubmitting}
            className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-danger hover:bg-red-100 disabled:opacity-60"
          >
            <X size={15} />
            Reject
          </button>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-text-primary">
          New Cleaner Application
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          Review all documents before approving
        </p>
      </div>

      <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <Clock size={18} className="mt-0.5 shrink-0 text-warning" />
        <div className="text-sm">
          <p className="font-semibold text-text-primary">Awaiting Review</p>
          <p className="mt-1 text-text-secondary">
            This applicant cannot take jobs until approved. Verify all
            documents, insurance, and bank details before approving.
          </p>
        </div>
      </div>

      {actionError && (
        <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {actionError}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-xl bg-surface border border-border overflow-hidden">
          <div className="bg-brand-navy text-white p-5">
            <p className="font-semibold leading-tight">{cleaner.full_name}</p>
            <p className="text-xs text-white/60">{cleaner.email}</p>
            <div className="mt-3">
              <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-medium">
                New Applicant
              </span>
            </div>
          </div>

          <div className="divide-y divide-border px-5 text-sm">
            <Row label="Phone" value={cleaner.phone_number || "—"} />
            <Row label="Services" value={`${cleaner.services.length} linked`} />
            <Row
              label="Bank"
              value={cleaner.bank_details?.bank_name ?? "Not provided"}
            />
            <Row
              label="Bank Verified"
              value={cleaner.bank_details?.is_verified ? "Yes" : "No"}
            />
          </div>
        </div>

        <div className="rounded-xl bg-surface border border-border p-5">
          <h3 className="mb-4 font-semibold text-text-primary">
            Document Checklist
          </h3>
          <div className="space-y-2.5">
            {cleaner.documents.length === 0 ? (
              <p className="text-sm text-text-muted">No documents submitted.</p>
            ) : (
              cleaner.documents.map((doc) => (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => setViewingDoc(doc)}
                  className="flex w-full items-center justify-between rounded-lg bg-surface-muted px-3 py-2.5 text-left hover:bg-border/30 transition-colors"
                >
                  <div className="flex items-center gap-2 text-sm">
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded ${
                        doc.status === "approved"
                          ? "bg-success"
                          : doc.status === "rejected"
                            ? "bg-danger"
                            : "bg-warning"
                      }`}
                    >
                      {doc.status === "approved" ? (
                        <Check size={12} strokeWidth={3} className="text-white" />
                      ) : doc.status === "rejected" ? (
                        <X size={12} strokeWidth={3} className="text-white" />
                      ) : (
                        <Clock size={11} className="text-white" />
                      )}
                    </span>
                    <span className="font-medium text-text-primary capitalize">
                      {doc.document_type.replace(/_/g, " ")}
                    </span>
                  </div>
                  <StatusBadge
                    label={doc.status}
                    tone={DOC_STATUS_TONE[doc.status] ?? "gray"}
                  />
                </button>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-surface border border-border p-5">
        <h3 className="mb-4 font-semibold text-text-primary">Admin Decision</h3>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
          Notes {`(required for rejection)`}
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add notes about this decision..."
          rows={3}
          className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
        />

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleApprove}
            disabled={isSubmitting}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-success hover:bg-emerald-100 min-w-[160px] disabled:opacity-60"
          >
            <Check size={15} />
            Approve Cleaner
          </button>
          <button
            type="button"
            onClick={handleReject}
            disabled={isSubmitting}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-semibold text-danger hover:bg-red-100 min-w-[160px] disabled:opacity-60"
          >
            <X size={15} />
            Reject Application
          </button>
        </div>
      </div>

      {viewingDoc && (
        <DocumentViewerModal
          document={viewingDoc}
          onClose={() => setViewingDoc(null)}
        />
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-3">
      <span className="text-text-muted">{label}</span>
      <span className="font-medium text-text-primary">{value}</span>
    </div>
  );
}