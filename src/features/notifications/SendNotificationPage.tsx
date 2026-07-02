import { useState } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { Users, Sparkles, Globe, Send } from "lucide-react";

const AUDIENCES = [
  {
    key: "customers",
    label: "All Customers",
    users: "3,412 users",
    icon: Users,
  },
  { key: "cleaners", label: "All Cleaners", users: "87 users", icon: Sparkles },
  { key: "everyone", label: "Everyone", users: "3,499 users", icon: Globe },
] as const;

const AUDIENCE_LABELS: Record<string, string> = {
  customers: "3,412 customers",
  cleaners: "87 cleaners",
  everyone: "3,499 users",
};

function NotificationTabs() {
  return (
    <div className="flex items-center gap-2">
      <Link
        to="/notifications/send"
        className="rounded-lg bg-brand-blue px-3 py-2 text-sm font-semibold text-white"
      >
        Send Notification
      </Link>
      <Link
        to="/notifications/history"
        className="rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
      >
        History
      </Link>
    </div>
  );
}

export function SendNotificationPage() {
  const [audience, setAudience] =
    useState<(typeof AUDIENCES)[number]["key"]>("customers");
  const [segment, setSegment] = useState("All selected users");
  const [title, setTitle] = useState("Summer Promo — 15% Off This Weekend!");
  const [body, setBody] = useState(
    "Book any cleaning service this Saturday or Sunday and get 15% off. Use code SUMMER25 at checkout. Valid for first-time and returning customers!",
  );
  const [notifType, setNotifType] = useState("Promotion");
  const [deepLink, setDeepLink] = useState("Home Screen");
  const [scheduleLater, setScheduleLater] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">
            Send Push Notification
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Reach customers, cleaners, or both
          </p>
        </div>
        <NotificationTabs />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-5">
          <div className="rounded-xl bg-surface border border-border p-5">
            <h3 className="mb-4 font-semibold text-text-primary">
              Target Audience
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {AUDIENCES.map((a) => {
                const Icon = a.icon;
                const isSelected = a.key === audience;
                return (
                  <button
                    key={a.key}
                    type="button"
                    onClick={() => setAudience(a.key)}
                    className={clsx(
                      "rounded-xl border p-4 text-left transition-colors",
                      isSelected
                        ? "border-brand-blue bg-sky-50"
                        : "border-border bg-surface hover:bg-surface-muted",
                    )}
                  >
                    <Icon
                      size={20}
                      className={
                        isSelected ? "text-brand-blue" : "text-text-secondary"
                      }
                    />
                    <p
                      className={clsx(
                        "mt-3 text-sm font-semibold",
                        isSelected ? "text-brand-blue" : "text-text-primary",
                      )}
                    >
                      {a.label}
                    </p>
                    <p className="mt-0.5 text-xs text-text-muted">{a.users}</p>
                  </button>
                );
              })}
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Segment / Filter (optional)
              </label>
              <input
                type="text"
                value={segment}
                onChange={(e) => setSegment(e.target.value)}
                className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>
          </div>

          <div className="rounded-xl bg-surface border border-border p-5">
            <h3 className="mb-4 font-semibold text-text-primary">
              Message Content
            </h3>

            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Notification Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-lg border border-brand-blue px-3 py-2.5 text-sm text-text-primary outline-none focus:ring-2 focus:ring-brand-blue/20"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Message Body
                </label>
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  rows={3}
                  className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                    Notification Type
                  </label>
                  <select
                    value={notifType}
                    onChange={(e) => setNotifType(e.target.value)}
                    className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                  >
                    <option>Promotion</option>
                    <option>Jobs</option>
                    <option>System</option>
                    <option>Feature</option>
                    <option>Payment</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                    Deep Link (optional)
                  </label>
                  <select
                    value={deepLink}
                    onChange={(e) => setDeepLink(e.target.value)}
                    className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                  >
                    <option>Home Screen</option>
                    <option>Bookings</option>
                    <option>Promotions</option>
                    <option>None</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-text-primary">
                    Schedule for later
                  </p>
                  <p className="text-xs text-text-muted">
                    Set a specific send time
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={scheduleLater}
                  onClick={() => setScheduleLater((v) => !v)}
                  className={clsx(
                    "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors",
                    scheduleLater ? "bg-brand-blue" : "bg-border",
                  )}
                >
                  <span
                    className={clsx(
                      "absolute left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
                      scheduleLater ? "translate-x-5" : "translate-x-0",
                    )}
                  />
                </button>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-success hover:bg-emerald-100"
              >
                <Send size={15} />
                Send Now
              </button>
              <button
                type="button"
                className="rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-text-secondary hover:bg-surface-muted"
              >
                Save Draft
              </button>
            </div>
          </div>
        </div>

        <div className="self-start rounded-xl bg-surface border border-border p-5">
          <h3 className="mb-4 border-b border-border pb-4 font-semibold text-text-primary">
            Preview
          </h3>

          <div className="rounded-xl bg-brand-navy p-4 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-brand-blue text-xs font-bold">
                  C
                </span>
                <span className="text-sm font-semibold">CleanNow</span>
              </div>
              <span className="text-xs text-white/50">now</span>
            </div>
            <p className="mt-2.5 text-sm font-semibold leading-snug">{title}</p>
            <p className="mt-1 text-xs text-white/70 line-clamp-2">{body}</p>
          </div>

          <div className="mt-5 divide-y divide-border text-sm">
            <div className="flex items-center justify-between py-2.5 first:pt-0">
              <span className="text-text-secondary">Recipients</span>
              <span className="font-semibold text-brand-blue">
                {AUDIENCE_LABELS[audience]}
              </span>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <span className="text-text-secondary">Type</span>
              <span className="font-medium text-text-primary">{notifType}</span>
            </div>
            <div className="flex items-center justify-between py-2.5 last:pb-0">
              <span className="text-text-secondary">Schedule</span>
              <span className="font-medium text-text-primary">
                {scheduleLater ? "Scheduled" : "Send immediately"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
