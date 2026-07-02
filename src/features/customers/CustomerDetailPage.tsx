import { Link, useParams } from "react-router-dom";
import {
  ChevronLeft,
  MessageSquare,
  AlertTriangle,
  ClipboardList,
  Wallet,
  Star,
  Plus,
} from "lucide-react";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";

const BOOKING_HISTORY: {
  id: string;
  service: string;
  date: string;
  cleaner: string;
  amount: string;
  status: string;
  tone: StatusTone;
}[] = [
  {
    id: "#KM-1284",
    service: "Apartment",
    date: "05 Jun",
    cleaner: "Maria S.",
    amount: "€109",
    status: "In Progress",
    tone: "blue",
  },
  {
    id: "#KM-1240",
    service: "Apartment",
    date: "29 May",
    cleaner: "Maria S.",
    amount: "€89",
    status: "Completed",
    tone: "green",
  },
  {
    id: "#KM-1198",
    service: "Windows",
    date: "20 May",
    cleaner: "Hans P.",
    amount: "€59",
    status: "Completed",
    tone: "green",
  },
  {
    id: "#KM-1142",
    service: "Apartment",
    date: "12 May",
    cleaner: "Eva B.",
    amount: "€109",
    status: "Cancelled",
    tone: "gray",
  },
];

export function CustomerDetailPage() {
  const { slug } = useParams();
  const customerSlug = slug ?? "sarah-mueller";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm">
          <Link
            to="/customers"
            className="flex items-center gap-1 text-text-secondary hover:text-text-primary"
          >
            <ChevronLeft size={16} />
            Customers
          </Link>
          <span className="text-text-muted">/</span>
          <span className="font-semibold text-text-primary">Sarah Mueller</span>
          <StatusBadge label="Active" tone="green" />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
          >
            <MessageSquare size={15} />
            Message
          </button>
          <Link
            to={`/customers/${customerSlug}/actions`}
            className="flex items-center gap-2 rounded-lg bg-amber-50 px-4 py-2 text-sm font-semibold text-warning hover:bg-amber-100"
          >
            <AlertTriangle size={15} />
            Suspend
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-surface border border-border p-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-50">
                <ClipboardList size={18} className="text-brand-blue" />
              </div>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-text-muted">
                Total Bookings
              </p>
              <p className="mt-1 text-2xl font-bold text-text-primary">8</p>
            </div>
            <div className="rounded-xl bg-surface border border-border p-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50">
                <Wallet size={18} className="text-warning" />
              </div>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-text-muted">
                Total Spent
              </p>
              <p className="mt-1 text-2xl font-bold text-text-primary">€720</p>
            </div>
            <div className="rounded-xl bg-surface border border-border p-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-yellow-50">
                <Star size={18} className="text-yellow-500" />
              </div>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-text-muted">
                Avg Review Given
              </p>
              <p className="mt-1 text-2xl font-bold text-text-primary">4.8</p>
            </div>
          </div>

          <div className="rounded-xl bg-surface border border-border">
            <div className="flex items-center gap-2 border-b border-border p-5 pb-4">
              <h3 className="font-semibold text-text-primary">
                Booking History
              </h3>
              <span className="rounded-full bg-surface-muted px-2 py-0.5 text-xs font-medium text-text-secondary">
                8 bookings
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-[11px] uppercase tracking-wide text-text-muted">
                    <th className="px-5 py-2 font-semibold">ID</th>
                    <th className="px-5 py-2 font-semibold">Service</th>
                    <th className="px-5 py-2 font-semibold">Date</th>
                    <th className="px-5 py-2 font-semibold">Cleaner</th>
                    <th className="px-5 py-2 font-semibold">Amount</th>
                    <th className="px-5 py-2 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {BOOKING_HISTORY.map((b) => (
                    <tr key={b.id} className="border-t border-border">
                      <td className="px-5 py-3 font-medium">
                        <Link
                          to={`/bookings/${b.id.replace("#", "")}`}
                          className="text-brand-blue hover:underline"
                        >
                          {b.id}
                        </Link>
                      </td>
                      <td className="px-5 py-3 text-text-secondary">
                        {b.service}
                      </td>
                      <td className="px-5 py-3 text-text-secondary">
                        {b.date}
                      </td>
                      <td className="px-5 py-3 text-text-secondary">
                        {b.cleaner}
                      </td>
                      <td className="px-5 py-3 font-medium text-text-primary">
                        {b.amount}
                      </td>
                      <td className="px-5 py-3">
                        <StatusBadge label={b.status} tone={b.tone} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between p-5 pt-4 border-t border-border">
              <p className="text-sm text-text-secondary">4 of 8 shown</p>
              <Link
                to={`/customers/${customerSlug}/bookings`}
                className="rounded-lg border border-border px-3 py-1.5 text-sm font-medium text-text-secondary hover:bg-surface-muted"
              >
                View All →
              </Link>
            </div>
          </div>

          <div className="rounded-xl bg-surface border border-border p-5">
            <h3 className="mb-4 font-semibold text-text-primary">
              Payment Methods on File
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-sm text-text-primary">
                  <span className="flex h-7 w-9 items-center justify-center rounded bg-surface-muted text-[10px] font-bold text-text-secondary">
                    VISA
                  </span>
                  Visa ending 4321
                </div>
                <StatusBadge label="Default" tone="green" />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-sm text-text-primary">
                  <span className="flex h-7 w-7 items-center justify-center rounded bg-blue-600 text-[11px] font-bold text-white">
                    P
                  </span>
                  PayPal connected
                </div>
                <StatusBadge label="Connected" tone="blue" />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-xl bg-surface border border-border overflow-hidden">
            <div className="bg-brand-navy text-white p-5">
              <div className="flex items-center gap-3">
                {/* <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-xl">
                  🙂
                </span> */}
                <div>
                  <p className="font-semibold leading-tight">Sarah Mueller</p>
                  <p className="text-xs text-white/60">sarah@email.com</p>
                </div>
              </div>
              <div className="mt-3">
                <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-medium">
                  Customer ID: #USR-412
                </span>
              </div>
            </div>

            <div className="divide-y divide-border px-5 text-sm">
              <Row label="Phone" value="+49 821 123456" />
              <Row label="Member Since" value="January 2025" />
              <RowBadge label="Account Status" value="Active" />
              <RowBadge label="Email Verified" value="Yes" />
              <Row label="Last Login" value="Today 09:10" />
              <Row label="Preferred Service" value="Apartment Cleaning" />
              <Row label="Saved Addresses" value="2 addresses" />
              <RowBadge label="Notifications" value="Enabled" />
              <RowBadge label="Marketing" value="Opted In" />
            </div>
          </div>

          <div className="rounded-xl bg-surface border border-border p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-text-primary">Admin Notes</h3>
              <button
                type="button"
                className="flex items-center gap-1 rounded-lg border border-border px-2.5 py-1 text-xs font-semibold text-text-secondary hover:bg-surface-muted"
              >
                <Plus size={13} />
                Add
              </button>
            </div>
            <p className="mt-3 text-sm text-text-muted">No admin notes yet.</p>
          </div>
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

function RowBadge({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-3">
      <span className="text-text-muted">{label}</span>
      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-success">
        {value}
      </span>
    </div>
  );
}
