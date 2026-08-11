import { apiClient } from "@/lib/apiClient";

export interface SettingsPayload {
  // General
  platform_name: string;
  support_email: string;
  support_phone: string;
  region: string;
  currency: string;
  // Commission tiers
  loyal_provider_min_jobs?: number;
  top_provider_min_jobs?: number;
  top_provider_min_rating?: number;
  auto_upgrade_cleaners?: boolean;
  notify_cleaner_tier_change?: boolean;
  standard_commission_rate?: number;
  loyal_provider_commission_rate?: number;
  top_provider_commission_rate?: number;
  // Booking
  expiry_time_minutes: number;
  max_advance_days: number;
  min_lead_time_hours: number;
  allow_recurring: boolean;
  allow_same_day: boolean;
  express_job_surcharge: boolean;
  express_job_surcharge_amount: string;
  // Cancellation
  early_cancellation_window_hours?: number;
  early_cancellation_fee_amount?: string;
  late_cancellation_window_hours?: number;
  free_cancellation_window_hours: number;
  late_cancellation_fee_amount: string;
  fee_split_cleaner_percent: string;
  fee_split_platform_percent: string;
  waive_first_cancellation: boolean;
  // Payout
  payout_schedule: string;
  payout_delay_hours: number;
  min_payout_threshold_amount: string;
  auto_payout_enabled: boolean;
  require_review_large_payouts: boolean;
}

export async function fetchPlatformSettings() {
  const { data } = await apiClient.get<{ data: SettingsPayload }>(
    "/admin/settings",
  );
  return data.data;
}

export async function updatePlatformSettings(payload: Partial<SettingsPayload>) {
  const { data } = await apiClient.put<{ data: SettingsPayload }>(
    "/admin/settings",
    payload,
  );
  return data.data;
}
