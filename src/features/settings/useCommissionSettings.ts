import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  fetchCommissionSettings,
  updateCommissionSettings,
  type CommissionSettingsResponse,
} from "./commissionApi";

export const commissionSettingsKeys = {
  base: ["admin-commission"] as const,
};

export function useCommissionSettings() {
  return useQuery<CommissionSettingsResponse>({
    queryKey: commissionSettingsKeys.base,
    queryFn: fetchCommissionSettings,
  });
}

export function useUpdateCommissionSettings() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (payload: {
      rate: number;
      tierName?: string;
      loyalProviderMinJobs?: number;
      topProviderMinJobs?: number;
      topProviderMinRating?: number;
      autoUpgradeCleaners?: boolean;
      notifyCleanerTierChange?: boolean;
      standardCommissionRate?: number;
      loyalProviderCommissionRate?: number;
      topProviderCommissionRate?: number;
    }) =>
      updateCommissionSettings({
        rate: payload.rate,
        tier_name: payload.tierName,
        loyal_provider_min_jobs: payload.loyalProviderMinJobs,
        top_provider_min_jobs: payload.topProviderMinJobs,
        top_provider_min_rating: payload.topProviderMinRating,
        auto_upgrade_cleaners: payload.autoUpgradeCleaners,
        notify_cleaner_tier_change: payload.notifyCleanerTierChange,
        standard_commission_rate: payload.standardCommissionRate,
        loyal_provider_commission_rate: payload.loyalProviderCommissionRate,
        top_provider_commission_rate: payload.topProviderCommissionRate,
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: commissionSettingsKeys.base });
    },
  });
}
