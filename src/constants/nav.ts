import {
  LayoutDashboard,
  CalendarCheck,
  Users,
  UserCog,
  Wallet,
  Receipt,
  Banknote,
  Wrench,
  Bell,
  FileText,
  BarChart3,
  Settings,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  path: string;
  icon: LucideIcon;
  /** how many distinct screens this section covers, for tracking build progress */
  screenCount: number;
  /** live count shown as a pill on the sidebar item (e.g. pending items) */
  badge?: number;
  badgeTone?: "red" | "amber";
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

/**
 * Sidebar structure — exactly as scoped:
 * Main > Users > Finance > Content > System
 * Update `screenCount` / add sub-routes as real screens are uploaded.
 */
export const NAV_GROUPS: NavGroup[] = [
  {
    label: "Main",
    items: [
      {
        label: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
        screenCount: 1,
      },
      {
        label: "Bookings",
        path: "/bookings",
        icon: CalendarCheck,
        screenCount: 4,
        badge: 4,
        badgeTone: "red",
      },
    ],
  },
  {
    label: "Users",
    items: [
      { label: "Customers", path: "/customers", icon: Users, screenCount: 3 },
      {
        label: "Cleaners",
        path: "/cleaners",
        icon: UserCog,
        screenCount: 4,
        badge: 3,
        badgeTone: "amber",
      },
    ],
  },
  {
    label: "Finance",
    items: [
      { label: "Revenue", path: "/revenue", icon: Wallet, screenCount: 1 },
      {
        label: "Transactions",
        path: "/transactions",
        icon: Receipt,
        screenCount: 3,
      },
      { label: "Payouts", path: "/payouts", icon: Banknote, screenCount: 1 },
    ],
  },
  {
    label: "Content",
    items: [
      { label: "Services", path: "/services", icon: Wrench, screenCount: 1 },
      {
        label: "Notifications",
        path: "/notifications",
        icon: Bell,
        screenCount: 2,
      },
      {
        label: "Legal & FAQ",
        path: "/legal-faq",
        icon: FileText,
        screenCount: 2,
      },
    ],
  },
  {
    label: "System",
    items: [
      { label: "Reports", path: "/reports", icon: BarChart3, screenCount: 1 },
      { label: "Settings", path: "/settings", icon: Settings, screenCount: 3 },
    ],
  },
];

/** Flat lookup so the Header can show the right page title for any route. */
export const ALL_NAV_ITEMS: NavItem[] = NAV_GROUPS.flatMap((g) => g.items);
