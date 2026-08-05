import { useCallback, useEffect, useState } from "react";
import { fetchAdminCustomers, type AdminCustomer } from "./customersApi";

const PAGE_SIZE = 20;

const STATUS_FILTER_MAP: Record<string, "active" | "suspended" | undefined> = {
  All: undefined,
  Active: "active",
  Suspended: "suspended",
  Recurring: undefined,
};

export function useCustomersList() {
  const [customers, setCustomers] = useState<AdminCustomer[]>([]);
  const [total, setTotal] = useState(0);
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
      const res = await fetchAdminCustomers({
        page,
        limit: PAGE_SIZE,
        status: STATUS_FILTER_MAP[statusFilter],
        search: search || undefined,
      });
      setCustomers(res.items);
      setTotal(res.meta.total);
    } catch (err: any) {
      setError(err?.response?.data?.message ?? "Failed to load customers.");
    } finally {
      setIsLoading(false);
    }
  }, [page, statusFilter, search]);

  useEffect(() => {
    load();
  }, [load]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return {
    customers,
    total,
    totalPages,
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