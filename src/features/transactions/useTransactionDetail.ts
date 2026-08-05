import { useCallback, useEffect, useState } from "react";
import {
  fetchAdminTransactionById,
  releaseTransactionPayout,
  holdTransactionPayout,
  issueTransactionRefund,
  type TransactionDetail,
} from "./transactionsApi";

export function useTransactionDetail(id: string | undefined) {
  const [transaction, setTransaction] = useState<TransactionDetail | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    if (!id) return;
    setIsLoading(true);
    setError(null);
    fetchAdminTransactionById(id)
      .then(setTransaction)
      .catch((err) =>
        setError(
          err?.response?.data?.message ?? "Failed to load transaction.",
        ),
      )
      .finally(() => setIsLoading(false));
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  const [releasing, setReleasing] = useState(false);
  const [releaseError, setReleaseError] = useState<string | null>(null);
  const release = async () => {
    if (!id) return;
    setReleasing(true);
    setReleaseError(null);
    try {
      await releaseTransactionPayout(id);
      load();
    } catch (err: any) {
      setReleaseError(
        err?.response?.data?.message ?? "Failed to release payout.",
      );
    } finally {
      setReleasing(false);
    }
  };

  const [holding, setHolding] = useState(false);
  const [holdError, setHoldError] = useState<string | null>(null);
  const hold = async (reason: string) => {
    if (!id) return;
    setHolding(true);
    setHoldError(null);
    try {
      await holdTransactionPayout(id, { reason });
      load();
    } catch (err: any) {
      setHoldError(err?.response?.data?.message ?? "Failed to hold payout.");
    } finally {
      setHolding(false);
    }
  };

  const [refunding, setRefunding] = useState(false);
  const [refundError, setRefundError] = useState<string | null>(null);
  const refund = async (amount: number, reason: string) => {
    if (!id) return;
    setRefunding(true);
    setRefundError(null);
    try {
      await issueTransactionRefund(id, { amount, reason });
      load();
    } catch (err: any) {
      setRefundError(
        err?.response?.data?.message ?? "Failed to issue refund.",
      );
    } finally {
      setRefunding(false);
    }
  };

  return {
    transaction,
    isLoading,
    error,
    refetch: load,
    release,
    releasing,
    releaseError,
    hold,
    holding,
    holdError,
    refund,
    refunding,
    refundError,
  };
}