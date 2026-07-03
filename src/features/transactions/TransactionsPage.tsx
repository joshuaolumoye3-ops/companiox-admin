import { useState } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { Search, Download } from "lucide-react";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";
import {
  ResponsiveTable,
  type ResponsiveTableColumn,
} from "@/components/ui/ResponsiveTable";

const FILTERS = [
  "All",
  "Payments",
  "Payouts",
  "Refunds",
  "Cancel Fees",
] as const;

type Transaction = {
  stripeId: string;
  date: string;
  time: string;
  type: "Payment" | "Payout" | "Refund" | "Cancel Fee";
  typeTone: StatusTone;
  booking: string;
  party: string;
  gross: string;
  commission: string;
  commissionTone: "positive" | "negative" | "none";
  net: string;
  status: string;
  statusTone: StatusTone;
  actionLabel: "View" | "Review";
};

const TRANSACTIONS: Transaction[] = [
  {
    stripeId: "pi_3PqX8A",
    date: "05 Jun",
    time: "09:16",
    type: "Payment",
    typeTone: "blue",
    booking: "#KM-1284",
    party: "Sarah M.",
    gross: "€109",
    commission: "+€21.80",
    commissionTone: "positive",
    net: "€87.20",
    status: "Held",
    statusTone: "amber",
    actionLabel: "View",
  },
  {
    stripeId: "pi_3PqW9B",
    date: "05 Jun",
    time: "09:00",
    type: "Payment",
    typeTone: "blue",
    booking: "#KM-1283",
    party: "Tom K.",
    gross: "€149",
    commission: "+€29.80",
    commissionTone: "positive",
    net: "€119.20",
    status: "Paid",
    statusTone: "green",
    actionLabel: "View",
  },
  {
    stripeId: "po_1Rxm3C",
    date: "04 Jun",
    time: "14:20",
    type: "Payout",
    typeTone: "purple",
    booking: "Weekly",
    party: "Maria S.",
    gross: "€384",
    commission: "—",
    commissionTone: "none",
    net: "€384",
    status: "Sent",
    statusTone: "green",
    actionLabel: "View",
  },
  {
    stripeId: "re_2Abc4D",
    date: "04 Jun",
    time: "11:00",
    type: "Refund",
    typeTone: "red",
    booking: "#KM-1270",
    party: "Anna L.",
    gross: "€89",
    commission: "-€17.80",
    commissionTone: "negative",
    net: "€71.20",
    status: "Refunded",
    statusTone: "green",
    actionLabel: "View",
  },
  {
    stripeId: "pi_3PqV5E",
    date: "04 Jun",
    time: "10:00",
    type: "Cancel Fee",
    typeTone: "amber",
    booking: "#KM-1275",
    party: "Marc D.",
    gross: "€20",
    commission: "+€5.00",
    commissionTone: "positive",
    net: "€15",
    status: "Paid",
    statusTone: "green",
    actionLabel: "View",
  },
  {
    stripeId: "pi_3PqT6F",
    date: "03 Jun",
    time: "09:30",
    type: "Payment",
    typeTone: "blue",
    booking: "#KM-1272",
    party: "Lisa R.",
    gross: "€59",
    commission: "+€11.80",
    commissionTone: "positive",
    net: "€47.20",
    status: "Failed",
    statusTone: "red",
    actionLabel: "Review",
  },
];

export function TransactionsPage() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof FILTERS)[number]>("All");
  const [currentPage, setCurrentPage] = useState(1);

  const handleExportCSV = () => {
    const headers = [
      "Date",
      "Stripe ID",
      "Type",
      "Booking",
      "Party",
      "Gross",
      "Commission",
      "Net",
      "Status",
    ];
    const rows = TRANSACTIONS.map((t) => [
      t.date,
      t.stripeId,
      t.type,
      t.booking,
      t.party,
      t.gross,
      t.commission,
      t.net,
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

  const columns: ResponsiveTableColumn<Transaction>[] = [
    {
      key: "date",
      label: "Date",
      render: (t) => (
        <div>
          <div>{t.date}</div>
          <div className="text-xs text-text-muted">{t.time}</div>
        </div>
      ),
    },
    {
      key: "stripeId",
      label: "Stripe ID",
      hideOnMobile: true,
      render: (t) => (
        <Link
          to={`/transactions/${t.stripeId}`}
          className="font-mono text-xs text-brand-blue hover:underline"
        >
          {t.stripeId}
        </Link>
      ),
    },
    {
      key: "type",
      label: "Type",
      render: (t) => <StatusBadge label={t.type} tone={t.typeTone} />,
    },
    {
      key: "booking",
      label: "Booking",
      hideOnMobile: true,
      render: (t) => t.booking,
    },
    { key: "party", label: "Party", render: (t) => t.party },
    {
      key: "gross",
      label: "Gross",
      render: (t) => (
        <span className="font-medium text-text-primary">{t.gross}</span>
      ),
    },
    {
      key: "commission",
      label: "Commission",
      hideOnMobile: true,
      render: (t) => (
        <span
          className={clsx(
            "font-medium",
            t.commissionTone === "positive" && "text-success",
            t.commissionTone === "negative" && "text-danger",
            t.commissionTone === "none" && "text-text-muted",
          )}
        >
          {t.commission}
        </span>
      ),
    },
    {
      key: "net",
      label: "Net",
      render: (t) => (
        <span className="font-medium text-text-primary">{t.net}</span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (t) => <StatusBadge label={t.status} tone={t.statusTone} />,
    },
    {
      key: "action",
      label: "",
      render: (t) =>
        t.actionLabel === "Review" ? (
          <Link
            to={`/transactions/${t.stripeId}`}
            className="rounded-lg bg-danger px-3 py-1.5 text-xs font-semibold text-white hover:bg-danger/90"
          >
            Review
          </Link>
        ) : (
          <Link
            to={`/transactions/${t.stripeId}`}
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
            6,410 total records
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

          <div className="relative flex-1 min-w-[220px] max-w-xs">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
            />
            <input
              type="text"
              placeholder="Search Stripe ID, booking..."
              className="w-full rounded-lg border border-border bg-surface px-9 py-2 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            />
          </div>

          <div className="ml-auto flex items-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActiveFilter(f)}
                className={clsx(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  activeFilter === f
                    ? "bg-brand-blue text-white"
                    : "border border-border bg-surface text-text-secondary hover:bg-surface-muted",
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <ResponsiveTable
          columns={columns}
          data={TRANSACTIONS}
          keyExtractor={(t) => t.stripeId}
        />

        <div className="flex flex-wrap items-center justify-between gap-3 p-4 md:p-5 pt-4 border-t border-border">
          <p className="text-sm text-text-secondary">Showing 1–6 of 6,410</p>
          <div className="flex items-center gap-1">
            {[1, 2, 3].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setCurrentPage(p)}
                className={clsx(
                  "h-8 w-8 rounded-lg border border-border text-sm font-medium",
                  p === currentPage
                    ? "bg-brand-blue text-white"
                    : "text-text-secondary hover:bg-surface-muted",
                )}
              >
                {p}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setCurrentPage(currentPage + 1)}
              className="h-8 w-8 rounded-lg border border-border text-sm font-medium text-text-secondary hover:bg-surface-muted"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
