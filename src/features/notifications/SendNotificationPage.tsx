import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import clsx from "clsx";
import { Users, Sparkles, Globe, Send, Loader2 } from "lucide-react";
import { useSendNotificationBroadcast } from "./useNotifications";
import type { SendBroadcastPayload } from "@/features/services/types";

const AUDIENCES = [
  {
    key: "all_clients",
    label: "All Customers",
    icon: Users,
  },
  { key: "all_cleaners", label: "All Cleaners", icon: Sparkles },
  { key: "all_users", label: "Everyone", icon: Globe },
] as const;

type AudienceKey = (typeof AUDIENCES)[number]["key"];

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
  const navigate = useNavigate();
  const [audience, setAudience] = useState<AudienceKey>("all_clients");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [notifType, setNotifType] = useState("Promotion");
  const [confirmOpen, setConfirmOpen] = useState(false);

  const sendMutation = useSendNotificationBroadcast();

  const audienceLabel = useMemo(
    () => AUDIENCES.find((a) => a.key === audience)?.label ?? audience,
    [audience],
  );

  const isFormValid = title.trim().length > 0 && body.trim().length > 0;

  function handleSendClick() {
    if (!isFormValid) return;
    setConfirmOpen(true);
  }

  async function handleConfirmSend() {
    setConfirmOpen(false);
    const payload: SendBroadcastPayload = {
      title: title.trim(),
      body: body.trim(),
      segment: audience,
    };

    try {
      const result = await sendMutation.mutateAsync(payload);
      setTitle("");
      setBody("");
      navigate("/notifications/history", {
        state: { justSentBroadcastId: result.broadcast_id },
      });
    } catch {
      // error state is surfaced below via sendMutation.isError
    }
  }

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
                  </button>
                );
              })}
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
                  placeholder="e.g. Summer Promo — 15% Off This Weekend!"
                  className="w-full rounded-lg border border-border px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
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
                  placeholder="Write the notification message…"
                  className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Notification Type (label only)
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
                <p className="mt-1 text-xs text-text-muted">
                  Note: the backend currently only stores segment, title, and
                  body — type is not yet persisted per broadcast.
                </p>
              </div>

              {sendMutation.isError && (
                <p className="text-sm text-danger">
                  Failed to send notification
                  {sendMutation.error instanceof Error
                    ? `: ${sendMutation.error.message}`
                    : "."}
                </p>
              )}
            </div>

            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                disabled={!isFormValid || sendMutation.isPending}
                onClick={handleSendClick}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-success hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {sendMutation.isPending ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <Send size={15} />
                )}
                {sendMutation.isPending ? "Sending…" : "Send Now"}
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
            <p className="mt-2.5 text-sm font-semibold leading-snug">
              {title || "Notification title"}
            </p>
            <p className="mt-1 text-xs text-white/70 line-clamp-2">
              {body || "Notification body will appear here."}
            </p>
          </div>

          <div className="mt-5 divide-y divide-border text-sm">
            <div className="flex items-center justify-between py-2.5 first:pt-0">
              <span className="text-text-secondary">Recipients</span>
              <span className="font-semibold text-brand-blue">
                {audienceLabel}
              </span>
            </div>
            <div className="flex items-center justify-between py-2.5 last:pb-0">
              <span className="text-text-secondary">Type</span>
              <span className="font-medium text-text-primary">
                {notifType}
              </span>
            </div>
          </div>
        </div>
      </div>

      {confirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-xl bg-surface p-5 shadow-xl">
            <h4 className="font-semibold text-text-primary">
              Send notification now?
            </h4>
            <p className="mt-2 text-sm text-text-secondary">
              This will send "{title}" to <strong>{audienceLabel}</strong>{" "}
              immediately. This cannot be undone.
            </p>
            <div className="mt-5 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="rounded-lg border border-border px-3 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmSend}
                className="rounded-lg bg-brand-blue px-3 py-2 text-sm font-semibold text-white hover:bg-brand-blue-dark"
              >
                Confirm & Send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}