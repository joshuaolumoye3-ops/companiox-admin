import { useCallback, useEffect, useState } from "react";
import {
  fetchAdminPayouts,
  type AdminPayout,
  type PayoutStatus,
} from "./payoutsApi";

const PAGE_SIZE = 20;

export const PAYOUT_FILTERS = ["All", "Pending", "Processing", "On Hold"] as const;

const FILTER_STATUS_MAP: Record<(typeof PAYOUT_FILTERS)[number], PayoutStatus | undefined> = {
  All: undefined,
  Pending: "pending",
  Processing: "processing",
  "On Hold": "held",
};

export function usePayoutsList() {
  const [payouts, setPayouts] = useState<AdminPayout[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] =
    useState<(typeof PAYOUT_FILTERS)[number]>("All");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetchAdminPayouts({
        page,
        limit: PAGE_SIZE,
        status: FILTER_STATUS_MAP[statusFilter],
      });
      setPayouts(res.items);
      setTotal(res.meta.total);
      setTotalPages(res.meta.total_pages);
    } catch (err: any) {
      setError(err?.response?.data?.message ?? "Failed to load payouts.");
    } finally {
      setIsLoading(false);
    }
  }, [page, statusFilter]);

  useEffect(() => {
    load();
  }, [load]);

  return {
    payouts,
    total,
    totalPages,
    page,
    setPage,
    statusFilter,
    setStatusFilter: (f: (typeof PAYOUT_FILTERS)[number]) => {
      setPage(1);
      setStatusFilter(f);
    },
    isLoading,
    error,
    refetch: load,
  };
}