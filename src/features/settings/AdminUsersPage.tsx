import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, Check, X, Plus } from "lucide-react";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";
import {
  ResponsiveTable,
  type ResponsiveTableColumn,
} from "@/components/ui/ResponsiveTable";

function SettingsTabs() {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <Link
        to="/settings"
        className="rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
      >
        Platform Settings
      </Link>
      <Link
        to="/settings/admins"
        className="rounded-lg bg-brand-blue px-3 py-2 text-sm font-semibold text-white"
      >
        Admin Users
      </Link>
      <Link
        to="/settings/commission"
        className="rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
      >
        Commission
      </Link>
    </div>
  );
}

type Admin = {
  name: string;
  email: string;
  role: string;
  roleTone: StatusTone;
  lastLogin: string;
  status: string;
  statusTone: StatusTone;
  isCurrentUser?: boolean;
};

const ADMINS: Admin[] = [
  {
    name: "Kingsley Madila",
    email: "admin@cleannow.de",
    role: "Super Admin",
    roleTone: "amber",
    lastLogin: "Today 09:00",
    status: "Active",
    statusTone: "green",
    isCurrentUser: true,
  },
  {
    name: "Sarah Admin",
    email: "sarah.a@cleannow.de",
    role: "Moderator",
    roleTone: "blue",
    lastLogin: "Yesterday",
    status: "Active",
    statusTone: "green",
  },
  {
    name: "Tom Support",
    email: "tom.s@cleannow.de",
    role: "Support Only",
    roleTone: "gray",
    lastLogin: "3 days ago",
    status: "Active",
    statusTone: "green",
  },
];

const PERMISSIONS: {
  label: string;
  superAdmin: boolean;
  moderator: boolean;
  supportOnly: boolean;
}[] = [
  {
    label: "View Dashboard",
    superAdmin: true,
    moderator: true,
    supportOnly: true,
  },
  {
    label: "Manage Bookings",
    superAdmin: true,
    moderator: true,
    supportOnly: false,
  },
  {
    label: "Approve Cleaners",
    superAdmin: true,
    moderator: true,
    supportOnly: false,
  },
  {
    label: "Manage Payouts",
    superAdmin: true,
    moderator: false,
    supportOnly: false,
  },
  {
    label: "Edit Settings",
    superAdmin: true,
    moderator: false,
    supportOnly: false,
  },
  {
    label: "Manage Admins",
    superAdmin: true,
    moderator: false,
    supportOnly: false,
  },
  {
    label: "Message Users",
    superAdmin: true,
    moderator: true,
    supportOnly: true,
  },
];

function PermissionIcon({ allowed }: { allowed: boolean }) {
  return allowed ? (
    <Check size={16} className="text-success" />
  ) : (
    <X size={16} className="text-danger" />
  );
}

export function AdminUsersPage() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Support Only");
  const [tempPassword, setTempPassword] = useState("Auto-generate");
  const [sendInvite, setSendInvite] = useState(true);

  const handleCreateAdmin = () => {
    if (!firstName || !email) {
      alert("Please fill in all fields");
      return;
    }
    alert(`Admin "${firstName}" created successfully!`);
    setFirstName("");
    setEmail("");
    setRole("Support Only");
  };

  const handleEditAdmin = (email: string) => {
    alert(`Edit admin: ${email}`);
  };

  const handleRemoveAdmin = (email: string) => {
    if (confirm(`Are you sure you want to remove this admin?`)) {
      alert(`Admin removed: ${email}`);
    }
  };

  const columns: ResponsiveTableColumn<Admin>[] = [
    {
      key: "name",
      label: "Admin",
      render: (item) => (
        <div className="flex items-center gap-2 font-medium text-text-primary">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-sky text-xs">
            🙂
          </span>
          {item.name}
        </div>
      ),
    },
    {
      key: "email",
      label: "Email",
      render: (item) => (
        <span className="text-text-secondary">{item.email}</span>
      ),
      hideOnMobile: true,
    },
    {
      key: "role",
      label: "Role",
      render: (item) => <StatusBadge label={item.role} tone={item.roleTone} />,
    },
    {
      key: "lastLogin",
      label: "Last Login",
      render: (item) => (
        <span className="text-text-secondary">{item.lastLogin}</span>
      ),
      hideOnMobile: true,
    },
    {
      key: "status",
      label: "Status",
      render: (item) => (
        <StatusBadge label={item.status} tone={item.statusTone} />
      ),
    },
    {
      key: "action",
      label: "Actions",
      render: (item) =>
        item.isCurrentUser ? (
          <span className="text-xs text-text-muted">You</span>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleEditAdmin(item.email)}
              className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-text-secondary hover:bg-surface-muted transition-colors"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => handleRemoveAdmin(item.email)}
              className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-danger hover:bg-red-100 transition-colors"
            >
              Remove
            </button>
          </div>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm">
          <Link
            to="/settings"
            className="flex items-center gap-1 text-text-secondary hover:text-text-primary"
          >
            <ChevronLeft size={16} />
            Settings
          </Link>
          <span className="text-text-muted">/</span>
          <span className="font-semibold text-text-primary">Admin Users</span>
        </div>
        <SettingsTabs />
      </div>

      <div>
        <h2 className="text-xl font-bold text-text-primary">
          Admin User Management
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          Control who can access the admin panel and what they can do
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-5">
          <div className="rounded-xl bg-surface border border-border">
            <div className="flex items-center justify-between border-b border-border p-4 md:p-5 pb-4">
              <h3 className="font-semibold text-text-primary">
                Admin Accounts
              </h3>
              <span className="rounded-full bg-surface-muted px-2.5 py-1 text-xs font-medium text-text-secondary">
                3 active
              </span>
            </div>
            <div className="p-4 md:p-5 pt-0">
              <ResponsiveTable
                columns={columns}
                data={ADMINS}
                keyExtractor={(item) => item.email}
                emptyMessage="No admin accounts found."
              />
            </div>
          </div>

          <div className="rounded-xl bg-surface border border-border">
            <h3 className="border-b border-border p-4 md:p-5 pb-4 font-semibold text-text-primary">
              Role Permissions
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-[11px] uppercase tracking-wide text-text-muted">
                    <th className="px-4 md:px-5 py-2 font-semibold">
                      Permission
                    </th>
                    <th className="px-4 md:px-5 py-2 font-semibold">
                      Super Admin
                    </th>
                    <th className="px-4 md:px-5 py-2 font-semibold">
                      Moderator
                    </th>
                    <th className="px-4 md:px-5 py-2 font-semibold">
                      Support Only
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {PERMISSIONS.map((p) => (
                    <tr key={p.label} className="border-t border-border">
                      <td className="px-4 md:px-5 py-3 font-medium text-text-primary">
                        {p.label}
                      </td>
                      <td className="px-4 md:px-5 py-3">
                        <PermissionIcon allowed={p.superAdmin} />
                      </td>
                      <td className="px-4 md:px-5 py-3">
                        <PermissionIcon allowed={p.moderator} />
                      </td>
                      <td className="px-4 md:px-5 py-3">
                        <PermissionIcon allowed={p.supportOnly} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-surface border border-border p-4 md:p-5">
          <h3 className="mb-4 font-semibold text-text-primary">
            Add New Admin
          </h3>

          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                First Name
              </label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First name"
                className="w-full rounded-lg border border-brand-blue px-3 py-2.5 text-sm text-text-primary outline-none focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@cleannow.de"
                className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Role
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              >
                <option>Support Only</option>
                <option>Moderator</option>
                <option>Super Admin</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Temporary Password
              </label>
              <input
                type="text"
                value={tempPassword}
                onChange={(e) => setTempPassword(e.target.value)}
                className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>

            <label className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-primary">
                  Send invite email
                </p>
                <p className="text-xs text-text-muted">
                  With login instructions
                </p>
              </div>
              <input
                type="checkbox"
                checked={sendInvite}
                onChange={(e) => setSendInvite(e.target.checked)}
                className="h-4 w-4 rounded border-border text-brand-blue focus:ring-brand-blue/20"
              />
            </label>

            <button
              type="button"
              onClick={handleCreateAdmin}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-blue py-2.5 text-sm font-semibold text-white hover:bg-brand-blue-dark transition-colors"
            >
              <Plus size={15} />
              Create Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
