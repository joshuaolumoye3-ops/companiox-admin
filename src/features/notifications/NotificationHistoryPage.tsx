import { Link } from "react-router-dom";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";
import {
  ResponsiveTable,
  type ResponsiveTableColumn,
} from "@/components/ui/ResponsiveTable";
import { useNotificationHistory } from "./useNotifications";
import type { NotificationBroadcastHistoryItem } from "@/features/services/types";

const SEGMENT_LABELS: Record<string, string> = {
  all_clients: "All Customers",
  all_cleaners: "All Cleaners",
  all_users: "Everyone",
  specific_user: "Specific User",
};

const SEGMENT_TONE: Record<string, StatusTone> = {
  all_clients: "purple",
  all_cleaners: "amber",
  all_users: "gray",
  specific_user: "blue",
};

function formatDate(iso: string) {
  const d = new Date(iso);
  const date = d.toLocaleDateString(undefined, {
    day: "2-digit",
    month: "short",
  });
  const time = d.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  return { date, time };
}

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
  const { data, isLoading, isError, error, refetch } =
    useNotificationHistory({ page: 1, limit: 50 });

  const items = data?.items ?? [];

  const columns: ResponsiveTableColumn<NotificationBroadcastHistoryItem>[] = [
    {
      key: "date",
      label: "Date Sent",
      render: (n) => {
        const { date, time } = formatDate(n.sent_at);
        return (
          <div>
            <div>{date}</div>
            <div className="text-xs text-text-muted">{time}</div>
          </div>
        );
      },
    },
    {
      key: "title",
      label: "Title",
      render: (n) => (
        <span className="font-medium text-text-primary">{n.title}</span>
      ),
    },
    {
      key: "segment",
      label: "Audience",
      render: (n) => (
        <StatusBadge
          label={SEGMENT_LABELS[n.segment] ?? n.segment}
          tone={SEGMENT_TONE[n.segment] ?? "gray"}
        />
      ),
    },
    {
      key: "recipient_count",
      label: "Sent To",
      render: (n) => n.recipient_count.toLocaleString(),
    },
    {
      key: "sent_by_admin_name",
      label: "Sent By",
      hideOnMobile: true,
      render: (n) => n.sent_by_admin_name,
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
        {isLoading && (
          <div className="py-10 text-center text-sm text-text-secondary">
            Loading notification history…
          </div>
        )}

        {isError && (
          <div className="flex flex-col items-center gap-3 py-10 text-center">
            <p className="text-sm text-danger">
              Failed to load notification history
              {error instanceof Error ? `: ${error.message}` : "."}
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-text-secondary hover:bg-surface-muted"
            >
              Retry
            </button>
          </div>
        )}

        {!isLoading && !isError && items.length === 0 && (
          <div className="py-10 text-center text-sm text-text-secondary">
            No notifications have been sent yet.
          </div>
        )}

        {!isLoading && !isError && items.length > 0 && (
          <ResponsiveTable
            columns={columns}
            data={items}
            keyExtractor={(n) => n.id}
          />
        )}
      </div>
    </div>
  );
}