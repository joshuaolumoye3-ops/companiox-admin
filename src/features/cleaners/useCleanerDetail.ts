import { useCallback, useEffect, useState } from "react";
import { fetchCleanerById, type CleanerDetail } from "./cleanersApi";

export function useCleanerDetail(id: string | undefined) {
  const [cleaner, setCleaner] = useState<CleanerDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!id) return;
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchCleanerById(id);
      setCleaner(data);
    } catch (err: any) {
      setError(err?.response?.data?.message ?? "Failed to load cleaner.");
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  return { cleaner, isLoading, error, refetch: load };
}