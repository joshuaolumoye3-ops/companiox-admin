import { apiClient } from "@/lib/apiClient";

export interface CommissionRule {
  id?: string;
  rate: number;
  tier_name?: string | null;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface CommissionSettingsResponse {
  current_default?: CommissionRule | null;
  history?: CommissionRule[];
  tier_settings?: {
    loyal_provider_min_jobs?: number;
    top_provider_min_jobs?: number;
    top_provider_min_rating?: number;
    auto_upgrade_cleaners?: boolean;
    notify_cleaner_tier_change?: boolean;
    standard_commission_rate?: number;
    loyal_provider_commission_rate?: number;
    top_provider_commission_rate?: number;
  };
}

export async function fetchCommissionSettings() {
  const { data } = await apiClient.get<{ data: CommissionSettingsResponse }>(
    "/admin/commission",
  );
  return data.data;
}

export async function updateCommissionSettings(payload: {
  rate: number;
  tier_name?: string;
  loyal_provider_min_jobs?: number;
  top_provider_min_jobs?: number;
  top_provider_min_rating?: number;
  auto_upgrade_cleaners?: boolean;
  notify_cleaner_tier_change?: boolean;
  standard_commission_rate?: number;
  loyal_provider_commission_rate?: number;
  top_provider_commission_rate?: number;
}) {
  const { data } = await apiClient.put<{
    data: {
      current_default: CommissionRule;
      tier_settings?: CommissionSettingsResponse["tier_settings"];
    };
  }>("/admin/commission", {
    rate: payload.rate,
    tier_name: payload.tier_name,
    loyal_provider_min_jobs: payload.loyal_provider_min_jobs,
    top_provider_min_jobs: payload.top_provider_min_jobs,
    top_provider_min_rating: payload.top_provider_min_rating,
    auto_upgrade_cleaners: payload.auto_upgrade_cleaners,
    notify_cleaner_tier_change: payload.notify_cleaner_tier_change,
    standard_commission_rate: payload.standard_commission_rate,
    loyal_provider_commission_rate: payload.loyal_provider_commission_rate,
    top_provider_commission_rate: payload.top_provider_commission_rate,
  });
  return data.data;
}
