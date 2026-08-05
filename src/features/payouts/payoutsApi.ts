import { apiClient } from "@/lib/apiClient";

export type PayoutStatus = "pending" | "held" | "processing" | "paid" | "failed";
export type PayoutSource = "system" | "cleaner_request";

export type AdminPayout = {
  id: string;
  cleaner_name: string;
  amount: number;
  net_amount: number;
  status: PayoutStatus;
  source: PayoutSource;
  booking_count: number;
  period_start: string;
  period_end: string;
  paid_at: string | null;
  created_at: string;
};

export type PayoutsMeta = {
  page: number;
  limit: number;
  total: number;
  total_pages: number;
};

export type PayoutsResponse = {
  items: AdminPayout[];
  meta: PayoutsMeta;
};

export type PayoutsQueryParams = {
  page?: number;
  limit?: number;
  status?: PayoutStatus;
  cleaner_id?: string;
  date_from?: string;
  date_to?: string;
};

export type PayoutBookingSummary = {
  booking_id: string;
  service_name: string;
  scheduled_date: string;
  net_earnings: number;
};

export type PayoutBankDetailSnapshot = {
  bank_name: string;
  account_name: string;
  account_number: string;
  bank_code?: string | null;
  [key: string]: unknown;
};

export type PayoutDetail = {
  id: string;
  cleaner: {
    id: string;
    full_name: string;
    email: string;
  };
  amount: number;
  net_amount: number;
  status: PayoutStatus;
  source: PayoutSource;
  booking_ids: string[];
  booking_count: number;
  bank_detail_snapshot: PayoutBankDetailSnapshot;
  period_start: string;
  period_end: string;
  paid_at: string | null;
  created_at: string;
  hold_reason: string | null;
  bookings: PayoutBookingSummary[];
};

export type TriggerAllPayoutsSummary = {
  total_processed: number;
  succeeded: number;
  failed: number;
  failures: { payout_id: string; reason: string }[];
};

export async function fetchAdminPayouts(params: PayoutsQueryParams = {}) {
  const { data } = await apiClient.get<{ data: PayoutsResponse }>(
    "/admin/payouts",
    { params },
  );
  return data.data;
}

export async function fetchAdminPayoutById(id: string) {
  const { data } = await apiClient.get<{ data: PayoutDetail }>(
    `/admin/payouts/${id}`,
  );
  return data.data;
}

export async function triggerAllAdminPayouts() {
  const { data } = await apiClient.post<{ data: TriggerAllPayoutsSummary }>(
    "/admin/payouts/trigger-all",
  );
  return data.data;
}

/** Pays out the payout. Works from "pending" OR "held" (releasing from held clears the hold). */
export async function releaseAdminPayout(
  id: string,
  payload: { notes?: string } = {},
) {
  const { data } = await apiClient.post(`/admin/payouts/${id}/release`, payload);
  return data;
}

export async function holdAdminPayout(id: string, payload: { reason: string }) {
  const { data } = await apiClient.put(`/admin/payouts/${id}/hold`, payload);
  return data;
}

/** Returns a held payout to "pending" without paying it out yet. */
export async function unholdAdminPayout(id: string) {
  const { data } = await apiClient.put(`/admin/payouts/${id}/unhold`, {});
  return data;
}