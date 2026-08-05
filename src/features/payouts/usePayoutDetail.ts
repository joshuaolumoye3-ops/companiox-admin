import { useCallback, useEffect, useState } from "react";
import {
  fetchAdminPayoutById,
  holdAdminPayout,
  releaseAdminPayout,
  unholdAdminPayout,
  type PayoutDetail,
} from "./payoutsApi";

type PayoutAction = "release" | "hold" | "unhold";

export function usePayoutDetail(id?: string) {
  const [payout, setPayout] = useState<PayoutDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState<PayoutAction | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!id) {
      setError("Invalid payout ID.");
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const payout = await fetchAdminPayoutById(id);
      setPayout(payout);
    } catch (err: any) {
      setError(err?.response?.data?.message ?? "Failed to load payout.");
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void load();
  }, [load]);

  const refresh = useCallback(async () => {
    await load();
  }, [load]);

  const release = useCallback(
    async (notes?: string) => {
      if (!id) return;
      setActionLoading("release");
      setActionError(null);
      try {
        await releaseAdminPayout(id, notes ? { notes } : {});
        await load();
      } catch (err: any) {
        setActionError(err?.response?.data?.message ?? "Failed to release payout.");
      } finally {
        setActionLoading(null);
      }
    },
    [id, load],
  );

  const hold = useCallback(
    async (reason: string) => {
      if (!id) return;
      setActionLoading("hold");
      setActionError(null);
      try {
        await holdAdminPayout(id, { reason });
        await load();
      } catch (err: any) {
        setActionError(err?.response?.data?.message ?? "Failed to hold payout.");
      } finally {
        setActionLoading(null);
      }
    },
    [id, load],
  );

  const unhold = useCallback(async () => {
    if (!id) return;
    setActionLoading("unhold");
    setActionError(null);
    try {
      await unholdAdminPayout(id);
      await load();
    } catch (err: any) {
      setActionError(err?.response?.data?.message ?? "Failed to unhold payout.");
    } finally {
      setActionLoading(null);
    }
  }, [id, load]);

  return {
    payout,
    isLoading,
    error,
    actionLoading,
    actionError,
    refresh,
    release,
    hold,
    unhold,
  };
}
