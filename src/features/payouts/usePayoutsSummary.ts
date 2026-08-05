import { useCallback, useEffect, useState } from "react";
import { fetchAdminPayouts, type PayoutStatus } from "./payoutsApi";

type BucketSummary = { totalAmount: number; count: number; capped: boolean };

export type PayoutsSummary = {
  pending: BucketSummary;
  processing: BucketSummary;
  paidThisWeek: BucketSummary;
  held: BucketSummary;
};

// NOTE: there's no aggregate endpoint on the backend yet, so this sums the
// first 100 rows per bucket client-side. Fine for now; swap for a real
// /admin/payouts/summary endpoint once queues get large (see `capped`).
const SUMMARY_FETCH_LIMIT = 100;

function startOfWeekISO() {
  const now = new Date();
  const day = now.getDay();
  const diff = (day === 0 ? -6 : 1) - day; // back to Monday
  const monday = new Date(now);
  monday.setDate(now.getDate() + diff);
  monday.setHours(0, 0, 0, 0);
  return monday.toISOString().slice(0, 10);
}

async function fetchBucket(
  status: PayoutStatus,
  dateFrom?: string,
): Promise<BucketSummary> {
  const res = await fetchAdminPayouts({
    status,
    date_from: dateFrom,
    limit: SUMMARY_FETCH_LIMIT,
    page: 1,
  });
  const totalAmount = res.items.reduce((sum, p) => sum + p.net_amount, 0);
  return {
    totalAmount,
    count: res.meta.total,
    capped: res.meta.total > SUMMARY_FETCH_LIMIT,
  };
}

export function usePayoutsSummary() {
  const [summary, setSummary] = useState<PayoutsSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const load = useCallback(async () => {
    setIsLoading(true);
    try {
      const [pending, processing, held, paidThisWeek] = await Promise.all([
        fetchBucket("pending"),
        fetchBucket("processing"),
        fetchBucket("held"),
        fetchBucket("paid", startOfWeekISO()),
      ]);
      setSummary({ pending, processing, held, paidThisWeek });
    } catch {
      setSummary(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { summary, isLoading, refetch: load };
}