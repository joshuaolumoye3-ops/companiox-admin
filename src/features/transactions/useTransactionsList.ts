import { useCallback, useEffect, useState } from "react";
import {
  fetchAdminTransactions,
  type AdminTransaction,
  type TransactionStatus,
} from "./transactionsApi";

const PAGE_SIZE = 20;

const FILTER_STATUS_MAP: Record<string, TransactionStatus | undefined> = {
  All: undefined,
  Payments: "captured",
  Payouts: undefined,
  Refunds: "refunded",
  "Cancel Fees": undefined,
};

export function useTransactionsList() {
  const [transactions, setTransactions] = useState<AdminTransaction[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] =
    useState<keyof typeof FILTER_STATUS_MAP>("All");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetchAdminTransactions({
        page,
        limit: PAGE_SIZE,
        status: FILTER_STATUS_MAP[statusFilter],
        search: search || undefined,
      });
      setTransactions(res.items);
      setTotal(res.meta.total);
      setTotalPages(res.meta.total_pages);
    } catch (err: any) {
      setError(
        err?.response?.data?.message ?? "Failed to load transactions.",
      );
    } finally {
      setIsLoading(false);
    }
  }, [page, statusFilter, search]);

  useEffect(() => {
    load();
  }, [load]);

  return {
    transactions,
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