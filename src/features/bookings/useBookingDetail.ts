import { useCallback, useEffect, useState } from "react";
import { useCurrencyStore } from "@/store/currencyStore";
import { fetchBookingById, type BookingDetailResponse } from "./bookingsApi";

export function useBookingDetail(id: string | undefined) {
  const setCurrency = useCurrencyStore((s) => s.setCurrency);
  const [booking, setBooking] = useState<BookingDetailResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!id) return;
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchBookingById(id);
      setBooking(data);
      if (data?.currency) {
        setCurrency(data.currency);
      }
    } catch (err: any) {
      setError(err?.response?.data?.message ?? "Failed to load booking.");
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  return { booking, isLoading, error, refetch: load };
}