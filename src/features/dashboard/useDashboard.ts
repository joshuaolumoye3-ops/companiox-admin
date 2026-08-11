import { useEffect, useState } from "react";
import { useCurrencyStore } from "@/store/currencyStore";
import {
  fetchDashboardStats,
  fetchDashboardChart,
  fetchRecentBookings,
  type DashboardStats,
  type DashboardChart,
  type AdminBooking,
} from "./dashboardApi";

export function useDashboard() {
  const setCurrency = useCurrencyStore((s) => s.setCurrency);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [chart, setChart] = useState<DashboardChart | null>(null);
  const [bookings, setBookings] = useState<AdminBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setIsLoading(true);
      setError(null);
      try {
        const [statsData, chartData, bookingsData] = await Promise.all([
          fetchDashboardStats(),
          fetchDashboardChart(),
          fetchRecentBookings(5),
        ]);
        if (!cancelled) {
          setStats(statsData);
          setChart(chartData);
          setBookings(bookingsData.items);
          setCurrency(statsData.revenue.currency);
        }
      } catch (err: any) {
        if (!cancelled) {
          setError(
            err?.response?.data?.message ?? "Failed to load dashboard data.",
          );
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return { stats, chart, bookings, isLoading, error };
}