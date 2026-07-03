import { Link } from "react-router-dom";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";
import {
  ResponsiveTable,
  type ResponsiveTableColumn,
} from "@/components/ui/ResponsiveTable";

type Notification = {
  date: string;
  time: string;
  title: string;
  type: string;
  typeTone: StatusTone;
  audience: string;
  sentTo: string;
  openRate: string;
  openRateTone: "good" | "muted";
  sentBy: string;
};

const NOTIFICATIONS: Notification[] = [
  {
    date: "05 Jun",
    time: "10:00",
    title: "Summer Promo — 15% Off This Weekend!",
    type: "Promo",
    typeTone: "purple",
    audience: "All Customers",
    sentTo: "3,412",
    openRate: "34.2%",
    openRateTone: "good",
    sentBy: "Super Admin",
  },
  {
    date: "04 Jun",
    time: "09:00",
    title: "New Express Jobs Available Near You",
    type: "Jobs",
    typeTone: "amber",
    audience: "All Cleaners",
    sentTo: "87",
    openRate: "61.8%",
    openRateTone: "good",
    sentBy: "Super Admin",
  },
  {
    date: "03 Jun",
    time: "14:00",
    title: "Scheduled Maintenance — 2am–4am",
    type: "System",
    typeTone: "gray",
    audience: "Everyone",
    sentTo: "3,499",
    openRate: "18.4%",
    openRateTone: "muted",
    sentBy: "Super Admin",
  },
  {
    date: "01 Jun",
    time: "12:00",
    title: "Try Our New Recurring Bookings Feature",
    type: "Feature",
    typeTone: "blue",
    audience: "Active Customers",
    sentTo: "1,890",
    openRate: "42.1%",
    openRateTone: "good",
    sentBy: "Super Admin",
  },
  {
    date: "28 May",
    time: "09:00",
    title: "Your Weekly Payout Has Been Sent",
    type: "Payment",
    typeTone: "green",
    audience: "All Cleaners",
    sentTo: "74",
    openRate: "78.4%",
    openRateTone: "good",
    sentBy: "System (Auto)",
  },
];

function NotificationTabs() {
  return (
    <div className="flex items-center gap-2">
      <Link
        to="/notifications/send"
        className="rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
      >
        Send Notification
      </Link>
      <Link
        to="/notifications/history"
        className="rounded-lg bg-brand-blue px-3 py-2 text-sm font-semibold text-white"
      >
        History
      </Link>
    </div>
  );
}

export function NotificationHistoryPage() {
  const columns: ResponsiveTableColumn<Notification>[] = [
    {
      key: "date",
      label: "Date Sent",
      render: (n) => (
        <div>
          <div>{n.date}</div>
          <div className="text-xs text-text-muted">{n.time}</div>
        </div>
      ),
    },
    {
      key: "title",
      label: "Title",
      render: (n) => (
        <span className="font-medium text-text-primary">{n.title}</span>
      ),
    },
    {
      key: "type",
      label: "Type",
      render: (n) => <StatusBadge label={n.type} tone={n.typeTone} />,
    },
    {
      key: "audience",
      label: "Audience",
      hideOnMobile: true,
      render: (n) => n.audience,
    },
    { key: "sentTo", label: "Sent To", render: (n) => n.sentTo },
    {
      key: "openRate",
      label: "Open Rate",
      render: (n) => (
        <span
          className={
            n.openRateTone === "good"
              ? "font-semibold text-success"
              : "font-semibold text-text-muted"
          }
        >
          {n.openRate}
        </span>
      ),
    },
    {
      key: "sentBy",
      label: "Sent By",
      hideOnMobile: true,
      render: (n) => n.sentBy,
    },
    {
      key: "actions",
      label: "",
      render: () => (
        <button
          type="button"
          className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-text-secondary hover:bg-surface-muted transition-colors"
        >
          View
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">
            Sent Notifications
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            All push notifications sent through the admin panel
          </p>
        </div>
        <NotificationTabs />
      </div>

      <div className="rounded-xl bg-surface border border-border p-4 md:p-5">
        <ResponsiveTable
          columns={columns}
          data={NOTIFICATIONS}
          keyExtractor={(n) => n.title}
        />
      </div>
    </div>
  );
}
