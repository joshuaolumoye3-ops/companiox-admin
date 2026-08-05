import { useCallback, useEffect, useState } from "react";
import { fetchCleaners, type AdminCleaner } from "./cleanersApi";

const PAGE_SIZE = 20;

const STATUS_FILTER_MAP: Record<string, string | undefined> = {
  All: undefined,
  Approved: "approved",
  "Pending Review": "pending_review",
  Suspended: "suspended",
  Rejected: "rejected",
};

export function useCleanersList() {
  const [cleaners, setCleaners] = useState<AdminCleaner[]>([]);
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
      const res = await fetchCleaners({
        offset: (page - 1) * PAGE_SIZE,
        limit: PAGE_SIZE,
        status: STATUS_FILTER_MAP[statusFilter],
        search: search || undefined,
      });
      setCleaners(res.cleaners);
      setTotal(res.total);
    } catch (err: any) {
      setError(err?.response?.data?.message ?? "Failed to load cleaners.");
    } finally {
      setIsLoading(false);
    }
  }, [page, statusFilter, search]);

  useEffect(() => {
    load();
  }, [load]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return {
    cleaners,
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