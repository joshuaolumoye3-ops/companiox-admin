import { useCallback, useEffect, useState } from "react";
import {
  fetchBookings,
  type AdminBooking,
  type AdminBookingsMeta,
} from "./bookingsApi";

const STATUS_FILTER_MAP: Record<string, string | undefined> = {
  All: undefined,
  Confirmed: "CONFIRMED",
  "In Progress": "IN_PROGRESS",
  Completed: "COMPLETED",
  Disputed: "DISPUTED",
};

export function useBookingsList() {
  const [items, setItems] = useState<AdminBooking[]>([]);
  const [meta, setMeta] = useState<AdminBookingsMeta | null>(null);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] =
    useState<keyof typeof STATUS_FILTER_MAP>("All");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetchBookings({
        page,
        limit: 10,
        status: STATUS_FILTER_MAP[statusFilter],
        search: search || undefined,
      });
      setItems(res.items);
      setMeta(res.meta);
    } catch (err: any) {
      setError(
        err?.response?.data?.message ?? "Failed to load bookings.",
      );
    } finally {
      setIsLoading(false);
    }
  }, [page, statusFilter, search]);

  useEffect(() => {
    load();
  }, [load]);

  return {
    items,
    meta,
    page,
    setPage,
    statusFilter,
    setStatusFilter,
    search,
    setSearch,
    isLoading,
    error,
    refetch: load,
  };
}