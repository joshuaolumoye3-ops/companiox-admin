import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronLeft, Check, X, Clock, FileText } from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";

const DOCUMENTS = [
  { label: "Government ID", submitted: true },
  { label: "Liability Insurance", submitted: true },
  { label: "Partner Agreement", submitted: true },
  { label: "Bank Statement", submitted: false },
];

export function CleanerVerifyPage() {
  const { slug } = useParams();
  const cleanerSlug = slug ?? "dieter-m";

  const [notes, setNotes] = useState("");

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
            Verify: Dieter M.
          </span>
          <StatusBadge label="Pending" tone="amber" />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-2 text-sm font-semibold text-success hover:bg-emerald-100"
          >
            <Check size={15} />
            Approve
          </button>
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-danger hover:bg-red-100"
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
          Submitted 3 June 2025 · Review all documents
        </p>
      </div>

      <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <Clock size={18} className="mt-0.5 shrink-0 text-warning" />
        <div className="text-sm">
          <p className="font-semibold text-text-primary">Awaiting Review</p>
          <p className="mt-1 text-text-secondary">
            This applicant cannot take jobs until approved. Verify all
            documents, insurance, and IBAN before approving.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-xl bg-surface border border-border overflow-hidden">
          <div className="bg-brand-navy text-white p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-xl">
                👨
              </span>
              <div>
                <p className="font-semibold leading-tight">Dieter Müller</p>
                <p className="text-xs text-white/60">dieter@email.de</p>
              </div>
            </div>
            <div className="mt-3">
              <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-medium">
                New Applicant
              </span>
            </div>
          </div>

          <div className="divide-y divide-border px-5 text-sm">
            <Row label="Phone" value="+49 821 11122233" />
            <Row label="Applied" value="3 June 2025" />
            <Row label="Services Applied" value="Apartment, Windows" />
            <Row label="Email Verified" value="Yes" />
            <Row label="IBAN Provided" value="Yes" />
            <Row label="Contract Signed" value="Yes · 3 Jun" />
          </div>
        </div>

        <div className="rounded-xl bg-surface border border-border p-5">
          <h3 className="mb-4 font-semibold text-text-primary">
            Document Checklist
          </h3>
          <div className="space-y-2.5">
            {DOCUMENTS.map((d) => (
              <div
                key={d.label}
                className={`flex items-center justify-between rounded-lg px-3 py-2.5 ${
                  d.submitted ? "bg-emerald-50" : "bg-amber-50"
                }`}
              >
                <div className="flex items-center gap-2 text-sm">
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded ${
                      d.submitted ? "bg-success" : "bg-warning"
                    }`}
                  >
                    {d.submitted ? (
                      <Check size={12} strokeWidth={3} className="text-white" />
                    ) : (
                      <FileText size={11} className="text-white" />
                    )}
                  </span>
                  <span className="font-medium text-text-primary">
                    {d.label}
                  </span>
                </div>
                {d.submitted ? (
                  <button
                    type="button"
                    className="text-sm font-medium text-brand-blue hover:underline"
                  >
                    View
                  </button>
                ) : (
                  <span className="text-sm text-warning">Not submitted</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-surface border border-border p-5">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-text-primary">
            Insurance Verification
          </h3>
          <StatusBadge label="Valid" tone="green" />
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <p className="text-xs text-text-muted">Insurer</p>
            <p className="mt-1 text-sm font-medium text-text-primary">
              Allianz Deutschland
            </p>
          </div>
          <div>
            <p className="text-xs text-text-muted">Policy Number</p>
            <p className="mt-1 text-sm font-medium text-text-primary">
              ALZ-4892-DE
            </p>
          </div>
          <div>
            <p className="text-xs text-text-muted">Expiry</p>
            <p className="mt-1 text-sm font-medium text-text-primary">
              31 December 2025
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-surface border border-border p-5">
        <h3 className="mb-4 font-semibold text-text-primary">Admin Decision</h3>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
          Notes (optional)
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
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-success hover:bg-emerald-100 min-w-[160px]"
          >
            <Check size={15} />
            Approve Cleaner
          </button>
          <button
            type="button"
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-semibold text-danger hover:bg-red-100 min-w-[160px]"
          >
            <X size={15} />
            Reject Application
          </button>
          <button
            type="button"
            className="flex-1 rounded-lg bg-amber-50 px-4 py-2.5 text-sm font-semibold text-warning hover:bg-amber-100 min-w-[160px]"
          >
            Request More Docs
          </button>
        </div>
      </div>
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
