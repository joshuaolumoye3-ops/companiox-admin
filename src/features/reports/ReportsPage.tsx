import { useState } from "react";
import {
  ClipboardList,
  Wallet,
  Users,
  Sparkles,
  Download,
  FileText,
  AlertTriangle,
} from "lucide-react";
import type { AdminReportType } from "./reportsApi";
import { useExportAdminReport } from "./useReports";

function DateField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
        {label}
      </label>
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
      />
    </div>
  );
}

function ExportButtons({
  csvTone,
  isLoading,
  onCsv,
}: {
  csvTone: "blue" | "green" | "amber" | "purple";
  isLoading: boolean;
  onCsv: () => void;
}) {
  const csvClasses: Record<typeof csvTone, string> = {
    blue: "bg-brand-blue text-white hover:bg-brand-blue-dark",
    green: "bg-emerald-50 text-success hover:bg-emerald-100",
    amber: "bg-amber-50 text-warning hover:bg-amber-100",
    purple: "bg-purple-50 text-purple-700 hover:bg-purple-100",
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <button
        type="button"
        onClick={onCsv}
        disabled={isLoading}
        className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${csvClasses[csvTone]} disabled:cursor-not-allowed disabled:opacity-60`}
      >
        <Download size={14} />
        {isLoading ? "Preparing CSV…" : "Export CSV"}
      </button>
      {/* <button
        type="button"
        disabled
        title="PDF export coming soon"
        className="flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-secondary disabled:cursor-not-allowed disabled:opacity-60"
      >
        <FileText size={14} />
        Export PDF
      </button> */}
    </div>
  );
}

export function ReportsPage() {
  const [bookingsFrom, setBookingsFrom] = useState("2025-06-01");
  const [bookingsTo, setBookingsTo] = useState("2025-06-05");
  const [bookingsStatus, setBookingsStatus] = useState("All statuses");

  const [revenueFrom, setRevenueFrom] = useState("2025-06-01");
  const [revenueTo, setRevenueTo] = useState("2025-06-05");
  const [groupBy, setGroupBy] = useState("Day");

  const [userType, setUserType] = useState("Customers");
  const [userStatus, setUserStatus] = useState("All");

  const [cleanerFrom, setCleanerFrom] = useState("2025-06-01");
  const [cleanerTo, setCleanerTo] = useState("2025-06-05");
  const [cleanerStatus, setCleanerStatus] = useState("All cleaners");

  const [exportMessage, setExportMessage] = useState<{
    type: "success" | "error" | "info";
    text: string;
  } | null>(null);

  const exportMutation = useExportAdminReport();
  const isExporting = exportMutation.isPending;

  function buildStatusValue(value: string, unsetLabel: string) {
    return value === unsetLabel ? "" : value;
  }

  function mapBookingStatus(value: string) {
    switch (value) {
      case "Confirmed":
        return "CONFIRMED";
      case "In Progress":
        return "IN_PROGRESS";
      case "Completed":
        return "COMPLETED";
      case "Cancelled":
        return "CANCELLED_FULL_REFUND,CANCELLED_WITH_FEE,BOOKING_EXPIRED";
      case "Disputed":
        return "DISPUTED";
      default:
        return "";
    }
  }

  function createDownload(blob: Blob, filename: string) {
    const url = window.URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.URL.revokeObjectURL(url);
  }

  async function handleExport(
    reportType: AdminReportType,
    filters: Record<string, unknown>,
  ) {
    setExportMessage(null);

    try {
      const { blob, filename } = await exportMutation.mutateAsync({
        reportType,
        filters,
        format: "csv",
      });

      createDownload(blob, filename);
      setExportMessage({
        type: "success",
        text: `${filename} is downloading.`,
      });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to export report. Please try again.";
      setExportMessage({ type: "error", text: message });
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-text-primary">Export Reports</h2>
        <p className="mt-1 text-sm text-text-secondary">
          Download platform data as CSV. PDF export is coming soon.
        </p>
      </div>

      {exportMessage ? (
        <div
          className={`rounded-xl border px-5 py-4 text-sm ${
            exportMessage.type === "success"
              ? "border-emerald-100 bg-emerald-50 text-success"
              : "border-rose-100 bg-rose-50 text-danger"
          }`}
        >
          {exportMessage.text}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="overflow-hidden rounded-xl border border-sky-100">
          <div className="flex items-center gap-2 bg-sky-50 px-5 py-3">
            <ClipboardList size={16} className="text-brand-blue" />
            <h3 className="font-semibold text-text-primary">Bookings Report</h3>
          </div>
          <div className="bg-surface p-5">
            <p className="text-sm text-text-secondary">
              All booking records including service, customer, cleaner, date,
              amount, and status.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <DateField
                label="Date From"
                value={bookingsFrom}
                onChange={setBookingsFrom}
              />
              <DateField
                label="Date To"
                value={bookingsTo}
                onChange={setBookingsTo}
              />
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Status Filter
              </label>
              <select
                value={bookingsStatus}
                onChange={(e) => setBookingsStatus(e.target.value)}
                className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              >
                <option>All statuses</option>
                <option>Confirmed</option>
                <option>In Progress</option>
                <option>Completed</option>
                <option>Cancelled</option>
                <option>Disputed</option>
              </select>
            </div>
            <div className="mt-5">
              <ExportButtons
                csvTone="blue"
                isLoading={isExporting}
                onCsv={() =>
                  handleExport("bookings", {
                    status: mapBookingStatus(bookingsStatus),
                    date_from: bookingsFrom,
                    date_to: bookingsTo,
                  })
                }
              />
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-emerald-100">
          <div className="flex items-center gap-2 bg-emerald-50 px-5 py-3">
            <Wallet size={16} className="text-success" />
            <h3 className="font-semibold text-text-primary">Revenue Report</h3>
          </div>
          <div className="bg-surface p-5">
            <p className="text-sm text-text-secondary">
              Revenue breakdown by date range, service type, commission earned,
              and payout totals.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <DateField
                label="Date From"
                value={revenueFrom}
                onChange={setRevenueFrom}
              />
              <DateField
                label="Date To"
                value={revenueTo}
                onChange={setRevenueTo}
              />
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Group By
              </label>
              <select
                value={groupBy}
                onChange={(e) => setGroupBy(e.target.value)}
                className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              >
                <option>Day</option>
                <option>Week</option>
                <option>Month</option>
                <option>Service Type</option>
              </select>
            </div>
            <div className="mt-5">
              <ExportButtons
                csvTone="green"
                isLoading={isExporting}
                onCsv={() =>
                  handleExport("revenue", {
                    date_from: revenueFrom,
                    date_to: revenueTo,
                    group_by: groupBy,
                  })
                }
              />
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-amber-100">
          <div className="flex items-center gap-2 bg-amber-50 px-5 py-3">
            <Users size={16} className="text-warning" />
            <h3 className="font-semibold text-text-primary">
              User Data Report
            </h3>
          </div>
          <div className="bg-surface p-5">
            <p className="text-sm text-text-secondary">
              Customer and cleaner account data. Includes registration dates,
              activity, and booking totals.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Account Type
                </label>
                <select
                  value={userType}
                  onChange={(e) => setUserType(e.target.value)}
                  className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                >
                  <option>Customers</option>
                  <option>Cleaners</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Status
                </label>
                <select
                  value={userStatus}
                  onChange={(e) => setUserStatus(e.target.value)}
                  className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                >
                  <option>All</option>
                  <option>Active</option>
                  <option>Suspended</option>
                </select>
              </div>
            </div>

            <div className="mt-4 flex gap-2 rounded-lg bg-amber-50 p-3 text-sm">
              <AlertTriangle
                size={15}
                className="mt-0.5 shrink-0 text-warning"
              />
              <p className="text-text-secondary">
                GDPR: Handle personal data exports with care. Log reason for
                export.
              </p>
            </div>

            <div className="mt-5">
              <ExportButtons
                csvTone="amber"
                isLoading={isExporting}
                onCsv={() =>
                  handleExport(userType === "Cleaners" ? "cleaners" : "customers", {
                    status: buildStatusValue(userStatus, "All"),
                  })
                }
              />
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-purple-100">
          <div className="flex items-center gap-2 bg-purple-50 px-5 py-3">
            <Sparkles size={16} className="text-purple-700" />
            <h3 className="font-semibold text-text-primary">
              Cleaner Performance Report
            </h3>
          </div>
          <div className="bg-surface p-5">
            <p className="text-sm text-text-secondary">
              Cleaner-level breakdown: jobs completed, ratings, earnings,
              cancellations, and payout history.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <DateField
                label="Date From"
                value={cleanerFrom}
                onChange={setCleanerFrom}
              />
              <DateField
                label="Date To"
                value={cleanerTo}
                onChange={setCleanerTo}
              />
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Filter by Status
              </label>
              <select
                value={cleanerStatus}
                onChange={(e) => setCleanerStatus(e.target.value)}
                className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              >
                <option>All cleaners</option>
                <option>Active</option>
                <option>Suspended</option>
                <option>Pending Approval</option>
              </select>
            </div>
            <div className="mt-5">
              <ExportButtons
                csvTone="purple"
                isLoading={isExporting}
                onCsv={() =>
                  handleExport("cleaners", {
                    status: buildStatusValue(cleanerStatus, "All cleaners"),
                    date_from: cleanerFrom,
                    date_to: cleanerTo,
                  })
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
