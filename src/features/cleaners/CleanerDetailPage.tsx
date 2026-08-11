import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ChevronLeft,
  AlertTriangle,
  Loader2,
  FileText,
  Image as ImageIcon,
  Check,
  Clock,
  X as XIcon,
} from "lucide-react";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";
import { DocumentViewerModal } from "@/components/ui/DocumentViewerModal";
import { useCleanerDetail } from "./useCleanerDetail";
import type { CleanerDocument } from "./cleanersApi";
import { formatCurrencyAmount } from "@/utils/currency";

const STATUS_TONE: Record<string, StatusTone> = {
  approved: "green",
  pending_review: "amber",
  suspended: "red",
  rejected: "red",
};

const DOC_STATUS_TONE: Record<string, StatusTone> = {
  approved: "green",
  pending: "amber",
  rejected: "red",
};

function statusLabel(status: string) {
  if (!status) return "Unset";
  return status
    .split("_")
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");
}

function formatDate(dateStr: string) {
  if (!dateStr || dateStr.startsWith("0001-01-01")) return "—";
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const BOOKING_STATUS_TONE: Record<string, StatusTone> = {
  COMPLETED: "green",
  MATCHING: "amber",
  IN_PROGRESS: "blue",
  CONFIRMED: "blue",
  CANCELLED: "gray",
  DISPUTED: "red",
};

export function CleanerDetailPage() {
  const { id } = useParams();
  const { cleaner, isLoading, error } = useCleanerDetail(id);
  const [viewingDoc, setViewingDoc] = useState<CleanerDocument | null>(null);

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
            {cleaner.full_name}
          </span>
          <StatusBadge
            label={statusLabel(cleaner.status)}
            tone={STATUS_TONE[cleaner.status] ?? "gray"}
          />
        </div>

        <div className="flex items-center gap-3">
          {/* <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
          >
            <MessageSquare size={15} />
            Message
          </button> */}
          {cleaner.status === "pending_review" ? (
            <Link
              to={`/cleaners/${cleaner.id}/verify`}
              className="flex items-center gap-2 rounded-lg bg-amber-50 px-4 py-2 text-sm font-semibold text-warning hover:bg-amber-100"
            >
              <AlertTriangle size={15} />
              Review Application
            </Link>
          ) : (
            <Link
              to={`/cleaners/${cleaner.id}/actions`}
              className="flex items-center gap-2 rounded-lg bg-amber-50 px-4 py-2 text-sm font-semibold text-warning hover:bg-amber-100"
            >
              <AlertTriangle size={15} />
              Actions
            </Link>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-5 min-w-0">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl bg-surface border border-border p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">
                Completed Jobs
              </p>
              <p className="mt-1 text-2xl font-bold text-text-primary">
                {cleaner.completed_jobs}
              </p>
            </div>
            <div className="rounded-xl bg-surface border border-border p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">
                Rating
              </p>
              <p className="mt-1 text-2xl font-bold text-text-primary">
                {cleaner.average_rating > 0
                  ? `${cleaner.average_rating.toFixed(1)} ★`
                  : "— ★"}
              </p>
            </div>
            <div className="rounded-xl bg-surface border border-border p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">
                Active Bookings
              </p>
              <p className="mt-1 text-2xl font-bold text-text-primary">
                {cleaner.active_bookings}
              </p>
            </div>
            <div className="rounded-xl bg-surface border border-border p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">
                Tier
              </p>
              <p className="mt-1 text-2xl font-bold text-text-primary capitalize">
                {cleaner.tier.replace(/_/g, " ")}
              </p>
            </div>
            <div className="rounded-xl bg-surface border border-border p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">
                Commission
              </p>
              <p className="mt-1 text-2xl font-bold text-text-primary">
                {Math.round(cleaner.commission_rate * 100)}%
              </p>
              <p className="mt-1 text-xs text-text-muted capitalize">
                {cleaner.commission_source}
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-surface border border-border">
            <div className="flex items-center justify-between border-b border-border p-5 pb-4">
              <h3 className="font-semibold text-text-primary">Recent Bookings</h3>
            </div>
            {cleaner.last_bookings.length === 0 ? (
              <p className="p-5 text-sm text-text-muted">No bookings yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-[11px] uppercase tracking-wide text-text-muted">
                      <th className="px-5 py-2 font-semibold">Booking</th>
                      <th className="px-5 py-2 font-semibold">Date</th>
                      <th className="px-5 py-2 font-semibold">Amount</th>
                      <th className="px-5 py-2 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cleaner.last_bookings.map((b) => (
                      <tr key={b.id} className="border-t border-border">
                        <td className="px-5 py-3 font-medium">
                          <Link
                            to={`/bookings/${b.id}`}
                            className="text-brand-blue hover:underline"
                          >
                            #{b.id.slice(0, 8)}
                          </Link>
                        </td>
                        <td className="px-5 py-3 text-text-secondary">
                          {formatDate(b.scheduled_date)} · {b.scheduled_time}
                        </td>
                        <td className="px-5 py-3 font-medium text-text-primary">
                          {formatCurrencyAmount(b.total_price, "NGN")}
                        </td>
                        <td className="px-5 py-3">
                          <StatusBadge
                            label={b.status}
                            tone={BOOKING_STATUS_TONE[b.status] ?? "gray"}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="rounded-xl bg-surface border border-border p-5">
            <h3 className="mb-4 font-semibold text-text-primary">
              Verification Documents
            </h3>
            {cleaner.documents.length === 0 ? (
              <p className="text-sm text-text-muted">No documents uploaded.</p>
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {cleaner.documents.map((doc) => {
                  const isImage = doc.mime_type.startsWith("image/");
                  return (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => setViewingDoc(doc)}
                      className="flex items-center gap-3 rounded-lg border border-border bg-surface-muted p-3 text-left hover:border-brand-blue transition-colors"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface">
                        {isImage ? (
                          <ImageIcon size={18} className="text-text-secondary" />
                        ) : (
                          <FileText size={18} className="text-text-secondary" />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-text-primary">
                          {doc.document_type.replace(/_/g, " ")}
                        </p>
                        <p className="truncate text-xs text-text-muted">
                          {doc.original_filename}
                        </p>
                      </div>
                      <StatusBadge
                        label={statusLabel(doc.status)}
                        tone={DOC_STATUS_TONE[doc.status] ?? "gray"}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-5 min-w-0">
          <div className="rounded-xl bg-surface border border-border overflow-hidden">
            <div className="bg-[#1c5c4a] text-white p-5">
              <p className="font-semibold leading-tight">{cleaner.full_name}</p>
              <p className="text-xs text-white/60">{cleaner.email}</p>
              <div className="mt-3">
                <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-medium">
                  {cleaner.is_active ? "Active" : "Inactive"}
                </span>
              </div>
            </div>

            <div className="divide-y divide-border px-5 text-sm">
              <div className="flex items-center justify-between py-3">
                <span className="text-text-muted">Phone</span>
                <span className="font-medium text-text-primary">
                  {cleaner.phone_number || "—"}
                </span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-text-muted">Tier</span>
                <span className="font-medium text-text-primary capitalize">
                  {cleaner.tier.replace(/_/g, " ")}
                </span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-text-muted">Commission</span>
                <span className="font-medium text-text-primary">
                  {Math.round(cleaner.commission_rate * 100)}%
                </span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-text-muted">Bank</span>
                <span className="font-medium text-text-primary">
                  {cleaner.bank_details?.bank_name ?? "—"}
                </span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-text-muted">Account Name</span>
                <span className="font-medium text-text-primary">
                  {cleaner.bank_details?.account_name ?? "—"}
                </span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-text-muted">Account Number</span>
                <span className="font-medium text-text-primary">
                  {cleaner.bank_details?.account_number ?? "—"}
                </span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-text-muted">Bank Verified</span>
                {cleaner.bank_details ? (
                  <StatusBadge
                    label={cleaner.bank_details.is_verified ? "Verified" : "Unverified"}
                    tone={cleaner.bank_details.is_verified ? "green" : "amber"}
                  />
                ) : (
                  <span className="text-text-muted">—</span>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-surface border border-border p-5">
            <h3 className="mb-3 font-semibold text-text-primary">
              Services Offered
            </h3>
            {cleaner.services.length === 0 ? (
              <p className="text-sm text-text-muted">No services linked.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {cleaner.services.map((s) => (
                  <span
                    key={s.id}
                    className="rounded-full bg-brand-sky px-2.5 py-1 text-xs font-medium text-brand-blue-dark"
                  >
                    Service #{s.service_id.slice(0, 8)}
                  </span>
                ))}
              </div>
            )}
            <p className="mt-2 text-xs text-text-muted">
              Showing linked service IDs — connect the services catalog to show
              names here.
            </p>
          </div>

          <div className="rounded-xl bg-surface border border-border p-5">
            <h3 className="mb-3 font-semibold text-text-primary">
              Document Summary
            </h3>
            <div className="space-y-2 text-sm">
              {cleaner.documents.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between">
                  <span className="text-text-secondary capitalize">
                    {doc.document_type.replace(/_/g, " ")}
                  </span>
                  <span className="flex items-center gap-1">
                    {doc.status === "approved" && (
                      <Check size={13} className="text-success" />
                    )}
                    {doc.status === "pending" && (
                      <Clock size={13} className="text-warning" />
                    )}
                    {doc.status === "rejected" && (
                      <XIcon size={13} className="text-danger" />
                    )}
                    <span className="text-xs text-text-muted capitalize">
                      {doc.status}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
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