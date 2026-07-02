import { Link } from "react-router-dom";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";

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

      <div className="rounded-xl bg-surface border border-border">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-wide text-text-muted">
                <th className="px-5 py-3 font-semibold">Date Sent</th>
                <th className="px-5 py-3 font-semibold">Title</th>
                <th className="px-5 py-3 font-semibold">Type</th>
                <th className="px-5 py-3 font-semibold">Audience</th>
                <th className="px-5 py-3 font-semibold">Sent To</th>
                <th className="px-5 py-3 font-semibold">Open Rate</th>
                <th className="px-5 py-3 font-semibold">Sent By</th>
                <th className="px-5 py-3 font-semibold" />
              </tr>
            </thead>
            <tbody>
              {NOTIFICATIONS.map((n) => (
                <tr key={n.title} className="border-t border-border">
                  <td className="px-5 py-3 text-text-secondary">
                    <div>{n.date}</div>
                    <div className="text-xs text-text-muted">{n.time}</div>
                  </td>
                  <td className="px-5 py-3 font-medium text-text-primary">
                    {n.title}
                  </td>
                  <td className="px-5 py-3">
                    <StatusBadge label={n.type} tone={n.typeTone} />
                  </td>
                  <td className="px-5 py-3 text-text-secondary">
                    {n.audience}
                  </td>
                  <td className="px-5 py-3 text-text-secondary">{n.sentTo}</td>
                  <td
                    className={
                      n.openRateTone === "good"
                        ? "px-5 py-3 font-semibold text-success"
                        : "px-5 py-3 font-semibold text-text-muted"
                    }
                  >
                    {n.openRate}
                  </td>
                  <td className="px-5 py-3 text-text-secondary">{n.sentBy}</td>
                  <td className="px-5 py-3">
                    <button
                      type="button"
                      className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-text-secondary hover:bg-surface-muted"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
