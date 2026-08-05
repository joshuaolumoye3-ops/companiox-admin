import { apiClient } from "@/lib/apiClient";

export type RevenueByService = {
  service_name: string;
  revenue: number;
  bookings_count: number;
};

export type TopEarningCleaner = {
  cleaner_id: string;
  full_name: string;
  total_earned: number;
};

export type AdminRevenueSummary = {
  currency: string;
  total_revenue_all_time: number;
  total_revenue_current_month: number;
  total_revenue_last_month: number;
  total_commission_earned: number;
  total_paid_to_cleaners: number;
  average_booking_value: number;
  revenue_by_service: RevenueByService[];
  top_earning_cleaners: TopEarningCleaner[];
};

export async function fetchAdminRevenueSummary() {
  const { data } = await apiClient.get<{ data: AdminRevenueSummary }>(
    "/admin/revenue",
  );
  return data.data;
}