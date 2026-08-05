import { apiClient } from "@/lib/apiClient";

export type DashboardStats = {
  bookings: {
    cancelled: number;
    completed: number;
    disputed: number;
    in_progress: number;
    total: number;
    upcoming: number;
  };
  cleaners: {
    approved: number;
    rejected: number;
    suspended: number;
    total: number;
    under_review: number;
  };
  clients: { total: number };
  pending_cleaner_applications: number;
  revenue: {
    all_time: number;
    currency: string;
    current_month: number;
  };
};

export type DashboardChartPoint = {
  date: string;
  bookings_count: number;
  revenue: number;
};

export type DashboardChart = {
  start_date: string;
  end_date: string;
  series: DashboardChartPoint[];
};

export type AdminBooking = {
  id: string;
  client_name: string;
  cleaner_name?: string;
  service_name: string;
  scheduled_date: string;
  scheduled_time: string;
  status: string;
  total_price: number;
  created_at: string;
};

type AdminBookingsResponse = {
  items: AdminBooking[];
  meta: {
    limit: number;
    page: number;
    total: number;
    total_pages: number;
  };
};

export async function fetchDashboardStats() {
  const { data } = await apiClient.get<{ data: DashboardStats }>(
    "/admin/dashboard/stats",
  );
  return data.data;
}

export async function fetchDashboardChart() {
  const { data } = await apiClient.get<{ data: DashboardChart }>(
    "/admin/dashboard/chart",
  );
  return data.data;
}

export async function fetchRecentBookings(limit = 10) {
  const { data } = await apiClient.get<{ data: AdminBookingsResponse }>(
    "/admin/bookings",
    { params: { limit } },
  );
  return data.data;
}