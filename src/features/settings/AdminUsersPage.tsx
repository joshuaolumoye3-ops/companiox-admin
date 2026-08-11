import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, Check, X, Plus } from "lucide-react";
import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";
import {
  ResponsiveTable,
  type ResponsiveTableColumn,
} from "@/components/ui/ResponsiveTable";
import { useAuthStore } from "@/store/authStore";
import {
  createAdminUser,
  deleteAdminUser,
  fetchAdminUsers,
  updateAdminUser,
  type AdminUserRecord,
} from "./adminUsersApi";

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
  id: string;
  name: string;
  email: string;
  role: string;
  roleTone: StatusTone;
  lastLogin: string;
  status: string;
  statusTone: StatusTone;
  isCurrentUser?: boolean;
  isActive: boolean;
};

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

function formatLastLogin(value: string) {
  const parsedDate = new Date(value);
  if (Number.isNaN(parsedDate.getTime())) {
    return "Never";
  }
  return parsedDate.toLocaleDateString();
}

export function AdminUsersPage() {
  const currentAdmin = useAuthStore((state) => state.admin);
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Support Only");
  const [tempPassword, setTempPassword] = useState("Auto-generate");
  const [sendInvite, setSendInvite] = useState(true);
  const [isActive, setIsActive] = useState(true);
  const [editingAdminId, setEditingAdminId] = useState<string | null>(null);

  const resetForm = () => {
    setFirstName("");
    setEmail("");
    setRole("Support Only");
    setTempPassword("Auto-generate");
    setSendInvite(true);
    setIsActive(true);
    setEditingAdminId(null);
  };

  const loadAdmins = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetchAdminUsers({ page: 1, limit: 100 });
      const mappedAdmins = response.items.map((item: AdminUserRecord) => ({
        id: item.id,
        name: item.full_name || item.email,
        email: item.email,
        role: item.email === currentAdmin?.email ? "Super Admin" : "Admin",
        roleTone: (item.email === currentAdmin?.email ? "amber" : "blue") as StatusTone,
        lastLogin: formatLastLogin(item.updated_at),
        status: item.is_active ? "Active" : "Suspended",
        statusTone: (item.is_active ? "green" : "gray") as StatusTone,
        isCurrentUser: currentAdmin?.id === item.id,
        isActive: item.is_active,
      }));
      setAdmins(mappedAdmins);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load admin users");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadAdmins();
  }, [currentAdmin?.id]);

  const generatePassword = () => `CleanNow-${Math.random().toString(36).slice(-6)}!`;

  const handleCreateOrUpdateAdmin = async () => {
    if (!firstName.trim() || !email.trim()) {
      setError("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      const password =
        tempPassword.trim() && tempPassword.trim().toLowerCase() !== "auto-generate"
          ? tempPassword.trim()
          : generatePassword();

      if (editingAdminId) {
        const updated = await updateAdminUser(editingAdminId, {
          email: email.trim().toLowerCase(),
          full_name: firstName.trim(),
          password: password,
          is_active: isActive,
        });
        setSuccess(`Admin "${updated.full_name || updated.email}" updated successfully.`);
      } else {
        const created = await createAdminUser({
          email: email.trim().toLowerCase(),
          full_name: firstName.trim(),
          password,
          is_active: isActive,
        });
        setSuccess(`Admin "${created.full_name || created.email}" created successfully.`);
      }

      resetForm();
      await loadAdmins();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save admin user");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditAdmin = (admin: Admin) => {
    setEditingAdminId(admin.id);
    setFirstName(admin.name);
    setEmail(admin.email);
    setRole(admin.role);
    setTempPassword("Auto-generate");
    setSendInvite(true);
    setIsActive(admin.isActive);
    setError(null);
    setSuccess(null);
  };

  const handleRemoveAdmin = async (admin: Admin) => {
    if (!window.confirm(`Are you sure you want to remove ${admin.email}?`)) {
      return;
    }

    setIsSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      await deleteAdminUser(admin.id);
      setSuccess(`Admin "${admin.email}" removed successfully.`);
      if (editingAdminId === admin.id) {
        resetForm();
      }
      await loadAdmins();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to remove admin user");
    } finally {
      setIsSubmitting(false);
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
              onClick={() => handleEditAdmin(item)}
              className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-text-secondary hover:bg-surface-muted transition-colors"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => handleRemoveAdmin(item)}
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
                {admins.filter((item) => item.isActive).length} active
              </span>
            </div>
            <div className="p-4 md:p-5 pt-0">
              {isLoading ? (
                <div className="py-6 text-center text-sm text-text-secondary">
                  Loading admin accounts...
                </div>
              ) : (
                <ResponsiveTable
                  columns={columns}
                  data={admins}
                  keyExtractor={(item) => item.id}
                  emptyMessage="No admin accounts found."
                />
              )}
            </div>
          </div>

          {/* <div className="rounded-xl bg-surface border border-border">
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
          </div> */}
        </div>

        <div className="rounded-xl bg-surface border border-border p-4 md:p-5">
          <h3 className="mb-4 font-semibold text-text-primary">
            {editingAdminId ? "Update Admin" : "Add New Admin"}
          </h3>

          <div className="space-y-4">
            {error ? (
              <div className="rounded-lg border border-danger bg-red-50 p-3 text-sm text-text-primary">
                {error}
              </div>
            ) : null}
            {success ? (
              <div className="rounded-lg border border-success bg-emerald-50 p-3 text-sm text-text-primary">
                {success}
              </div>
            ) : null}

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Full Name
              </label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Full name"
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
                {/* <option>Support Only</option>
                <option>Moderator</option> */}
                <option>Super Admin</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                 Password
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
                  Account active
                </p>
                <p className="text-xs text-text-muted">
                  Allow this admin to sign in
                </p>
              </div>
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="h-4 w-4 rounded border-border text-brand-blue focus:ring-brand-blue/20"
              />
            </label>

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

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleCreateOrUpdateAdmin}
                disabled={isSubmitting}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-brand-blue py-2.5 text-sm font-semibold text-white hover:bg-brand-blue-dark transition-colors disabled:opacity-60"
              >
                <Plus size={15} />
                {isSubmitting
                  ? editingAdminId
                    ? "Updating..."
                    : "Creating..."
                  : editingAdminId
                    ? "Update Admin"
                    : "Create Admin"}
              </button>
              {editingAdminId ? (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg border border-border px-3 py-2.5 text-sm font-semibold text-text-secondary"
                >
                  Cancel
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
