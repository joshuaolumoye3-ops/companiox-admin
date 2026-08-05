import { createBrowserRouter, Navigate } from "react-router-dom";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";

import { SignInPage } from "@/features/auth/SignInPage";
import { DashboardPage } from "@/features/dashboard/DashboardPage";

import { BookingsListPage } from "@/features/bookings/BookingsListPage";
import { BookingDetailPage } from "@/features/bookings/BookingsDetailPage";
import { BookingOverridePage } from "@/features/bookings/BookingOverridePage";
import { BookingDisputePage } from "@/features/bookings/BookingDisputePage";
import { CustomersPage } from "@/features/customers/CustomersPage";
import { CustomerDetailPage } from "@/features/customers/CustomerDetailPage";
import { CustomerActionsPage } from "@/features/customers/CustomerActionsPage";

import { CleanersPage } from "@/features/cleaners/CleanersPage";
import { CleanerDetailPage } from "@/features/cleaners/CleanerDetailPage";
import { CleanerVerifyPage } from "@/features/cleaners/CleanerVerifyPage";
import { CleanerActionsPage } from "@/features/cleaners/CleanerActionsPage";
import { RevenuePage } from "@/features/revenue/RevenuePage";
import { TransactionsPage } from "@/features/transactions/TransactionsPage";
import { TransactionDetailPage } from "@/features/transactions/TransactionDetailPage";
import { RefundsPage } from "@/features/transactions/RefundsPage";
import { PayoutDetailPage } from "@/features/payouts/PayoutDetailPage";
import { PayoutsPage } from "@/features/payouts/PayoutsPage";
import { ServicesPage } from "@/features/services/ServicesPage";
import { SendNotificationPage } from "@/features/notifications/SendNotificationPage";
import { NotificationHistoryPage } from "@/features/notifications/NotificationHistoryPage";
import { LegalPagesPage } from "@/features/legal-faq/LegalPagesPage";
import { FaqManagerPage } from "@/features/legal-faq/FaqManagerPage";
import { ReportsPage } from "@/features/reports/ReportsPage";
import { SettingsPage } from "@/features/settings/SettingsPage";
import { AdminUsersPage } from "@/features/settings/AdminUsersPage";
import { CommissionSettingsPage } from "@/features/settings/CommissionSettingsPage";

export const router = createBrowserRouter([
  { path: "/signin", element: <SignInPage /> },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          { path: "/", element: <Navigate to="/dashboard" replace /> },
          { path: "/dashboard", element: <DashboardPage /> },
          { path: "/bookings", element: <BookingsListPage /> },
          { path: "/bookings/:id", element: <BookingDetailPage /> },
          { path: "/bookings/:id/override", element: <BookingOverridePage /> },
          { path: "/bookings/:id/dispute", element: <BookingDisputePage /> },
          { path: "/customers", element: <CustomersPage /> },
          { path: "/customers/:id", element: <CustomerDetailPage /> },
          { path: "/customers/:id/actions", element: <CustomerActionsPage />},
          { path: "/cleaners", element: <CleanersPage /> },
          { path: "/cleaners/:id", element: <CleanerDetailPage /> },
          { path: "/cleaners/:id/verify", element: <CleanerVerifyPage /> },
          { path: "/cleaners/:id/actions", element: <CleanerActionsPage /> },
          { path: "/revenue", element: <RevenuePage /> },
          { path: "/transactions", element: <TransactionsPage /> },
          { path: "/transactions/:id", element: <TransactionDetailPage /> },
          { path: "/refunds", element: <RefundsPage /> },
          { path: "/payouts", element: <PayoutsPage /> },
          { path: "/payouts/:id", element: <PayoutDetailPage /> },
          { path: "/services", element: <ServicesPage /> },
          {
            path: "/notifications",
            element: <Navigate to="/notifications/send" replace />,
          },
          { path: "/notifications/send", element: <SendNotificationPage /> },
          {
            path: "/notifications/history",
            element: <NotificationHistoryPage />,
          },
          { path: "/legal-faq", element: <LegalPagesPage /> },
          { path: "/legal-faq/faq", element: <FaqManagerPage /> },

          { path: "/reports", element: <ReportsPage /> },
          { path: "/settings", element: <SettingsPage /> },
          { path: "/settings/admins", element: <AdminUsersPage /> },
          { path: "/settings/commission", element: <CommissionSettingsPage /> },
        ],
      },
    ],
  },
]);
