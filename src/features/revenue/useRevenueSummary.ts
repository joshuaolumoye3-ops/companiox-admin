import { useCallback, useEffect, useState } from "react";
import {
  fetchAdminRevenueSummary,
  type AdminRevenueSummary,
} from "./revenueApi";

export function useRevenueSummary() {
  const [summary, setSummary] = useState<AdminRevenueSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchAdminRevenueSummary();
      setSummary(data);
    } catch (err: any) {
      setError(
        err?.response?.data?.message ?? "Failed to load revenue summary.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { summary, isLoading, error, refetch: load };
}