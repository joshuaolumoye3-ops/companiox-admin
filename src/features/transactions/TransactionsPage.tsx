import { useState } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { Search, Download, Loader2, AlertCircle } from "lucide-react";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";
import {
  ResponsiveTable,
  type ResponsiveTableColumn,
} from "@/components/ui/ResponsiveTable";
import { useTransactionsList } from "./useTransactionsList";
import type { AdminTransaction, TransactionStatus } from "./transactionsApi";

const FILTERS = ["All", "Payments", "Payouts", "Refunds", "Cancel Fees"] as const;

const STATUS_TONE: Record<TransactionStatus, StatusTone> = {
  pending: "amber",
  held: "amber",
  captured: "green",
  failed: "red",
  refunded: "gray",
};

const STATUS_LABEL: Record<TransactionStatus, string> = {
  pending: "Pending",
  held: "Held",
  captured: "Paid",
  failed: "Failed",
  refunded: "Refunded",
};

function formatMoney(amountInMinorUnits: number) {
  return `€${(amountInMinorUnits)}`;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
  });
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function TransactionsPage() {
  const {
    transactions,
    total,
    totalPages,
    page,
    setPage,
    statusFilter,
    setStatusFilter,
    // search,
    setSearch,
    isLoading,
    error,
  } = useTransactionsList();

  const [searchInput, setSearchInput] = useState("");

  const handleExportCSV = () => {
    const headers = [
      "Date",
      "Transaction ID",
      "Booking ID",
      "Client",
      "Amount",
      "Provider",
      "Status",
    ];
    const rows = transactions.map((t) => [
      t.created_at,
      t.id,
      t.booking_id,
      t.client_name,
      (t.amount / 100).toString(),
      t.provider,
      t.status,
    ]);

    const csv = [headers, ...rows].map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const columns: ResponsiveTableColumn<AdminTransaction>[] = [
    {
      key: "date",
      label: "Date",
      render: (t) => (
        <div>
          <div>{formatDate(t.created_at)}</div>
          <div className="text-xs text-text-muted">{formatTime(t.created_at)}</div>
        </div>
      ),
    },
    {
      key: "id",
      label: "Transaction ID",
      hideOnMobile: true,
      render: (t) => (
        <Link
          to={`/transactions/${t.id}`}
          className="font-mono text-xs text-brand-blue hover:underline"
        >
          {t.id.slice(0, 8)}
        </Link>
      ),
    },
    {
      key: "booking_id",
      label: "Booking",
      hideOnMobile: true,
      render: (t) => (
        <Link
          to={`/bookings/${t.booking_id}`}
          className="font-mono text-xs text-brand-blue hover:underline"
        >
          #{t.booking_id.slice(0, 8)}
        </Link>
      ),
    },
    {
      key: "client_name",
      label: "Client",
      render: (t) => (
        <span className="font-medium text-text-primary">{t.client_name}</span>
      ),
    },
    {
      key: "amount",
      label: "Amount",
      render: (t) => (
        <span className="font-medium text-text-primary">
          {formatMoney(t.amount)}
        </span>
      ),
    },
    {
      key: "provider",
      label: "Provider",
      hideOnMobile: true,
      render: (t) => (
        <span className="capitalize text-text-secondary">{t.provider}</span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (t) => (
        <StatusBadge label={STATUS_LABEL[t.status]} tone={STATUS_TONE[t.status]} />
      ),
    },
    {
      key: "action",
      label: "",
      render: (t) =>
        t.status === "failed" ? (
          <Link
            to={`/transactions/${t.id}`}
            className="rounded-lg bg-danger px-3 py-1.5 text-xs font-semibold text-white hover:bg-danger/90"
          >
            Review
          </Link>
        ) : (
          <Link
            to={`/transactions/${t.id}`}
            className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-text-secondary hover:bg-surface-muted"
          >
            View
          </Link>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">
            All Transactions
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            {total.toLocaleString()} total records
          </p>
        </div>
        <button
          type="button"
          onClick={handleExportCSV}
          className="flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>

      <div className="rounded-xl bg-surface border border-border">
        <div className="flex flex-wrap items-center gap-3 p-4 md:p-5 pb-4">
          <h3 className="font-semibold text-text-primary mr-2">
            Transaction Log
          </h3>

          <form
            className="relative flex-1 min-w-[220px] max-w-xs"
            onSubmit={(e) => {
              e.preventDefault();
              setPage(1);
              setSearch(searchInput);
            }}
          >
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
            />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search transaction, booking..."
              className="w-full rounded-lg border border-border bg-surface px-9 py-2 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            />
          </form>

          <div className="ml-auto flex items-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setPage(1);
                  setStatusFilter(f);
                }}
                className={clsx(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  statusFilter === f
                    ? "bg-brand-blue text-white"
                    : "border border-border bg-surface text-text-secondary hover:bg-surface-muted",
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="mx-4 md:mx-5 mb-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-danger">
            <AlertCircle size={16} className="shrink-0" />
            {error}
          </div>
        )}

        {isLoading ? (
          <div className="flex items-center justify-center gap-2 py-16 text-text-secondary">
            <Loader2 size={18} className="animate-spin" />
            Loading transactions...
          </div>
        ) : transactions.length === 0 ? (
          <div className="py-16 text-center text-sm text-text-secondary">
            No transactions found.
          </div>
        ) : (
          <ResponsiveTable
            columns={columns}
            data={transactions}
            keyExtractor={(t) => t.id}
          />
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 p-4 md:p-5 pt-4 border-t border-border">
          <p className="text-sm text-text-secondary">
            {total === 0
              ? "Showing 0 transactions"
              : `Showing ${(page - 1) * 20 + 1}–${Math.min(page * 20, total)} of ${total.toLocaleString()}`}
          </p>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className="h-8 w-8 rounded-lg border border-border text-sm font-medium text-text-secondary hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-50"
            >
              ‹
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
              .reduce<number[]>((acc, p) => {
                if (acc.length && p - acc[acc.length - 1] > 1) acc.push(-1);
                acc.push(p);
                return acc;
              }, [])
              .map((p, idx) =>
                p === -1 ? (
                  <span
                    key={`ellipsis-${idx}`}
                    className="px-1 border border-border text-text-muted"
                  >
                    …
                  </span>
                ) : (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPage(p)}
                    className={clsx(
                      "h-8 w-8 rounded-lg border border-border text-sm font-medium",
                      p === page
                        ? "bg-brand-blue text-white"
                        : "text-text-secondary hover:bg-surface-muted",
                    )}
                  >
                    {p}
                  </button>
                ),
              )}
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
              className="h-8 w-8 rounded-lg border border-border text-sm font-medium text-text-secondary hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-50"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}