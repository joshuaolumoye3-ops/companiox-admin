import { apiClient } from "@/lib/apiClient";

export type CleanerStatus = "approved" | "draft" | "rejected" | "suspended" | "under_review" | "";

export type AdminCleaner = {
  id: string;
  full_name: string;
  email: string;
  phone_number: string;
  status: CleanerStatus;
  average_rating: number;
  commission_rate: number;
  commission_percentage: number;
  tier: string;
  completed_jobs: number;
  created_at: string;
};

export type CleanersResponse = {
  cleaners: AdminCleaner[];
  total: number;
};

export type CleanersQueryParams = {
  offset?: number;
  limit?: number;
  status?: string;
  search?: string;
};

export type CleanerDocument = {
  id: string;
  cleaner_id: string;
  document_type: string;
  file_url: string;
  original_filename: string;
  file_size_bytes: number;
  mime_type: string;
  storage_provider: string;
  public_id: string;
  status: string;
  uploaded_at: string;
  updated_at: string;
};

export type CleanerBankDetails = {
  id: string;
  cleaner_id: string;
  bank_name: string;
  account_name: string;
  account_number: string;
  bank_code: string;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
};

export type CleanerServiceLink = {
  id: string;
  cleaner_id: string;
  service_id: string;
  created_at: string;
  updated_at: string;
};

export type CleanerBooking = {
  id: string;
  client_id: string;
  service_id: string;
  address_id: string;
  cleaner_id: string;
  arrived_at?: string;
  status: string;
  scheduled_date: string;
  scheduled_time: string;
  frequency: string;
  notes?: string;
  base_price: number;
  extras_total: number;
  promo_discount: number;
  total_price: number;
  payment_id: string;
  created_at: string;
  updated_at: string;
};

export type CleanerDetail = {
  id: string;
  full_name: string;
  email: string;
  phone_number: string;
  status: string;
  is_active: boolean;
  average_rating: number;
  completed_jobs: number;
  active_bookings: number;
  tier: string;
  commission_rate: number;
  commission_percentage: number;
  commission_source: string;
  bank_details: CleanerBankDetails | null;
  services: CleanerServiceLink[];
  documents: CleanerDocument[];
  last_bookings: CleanerBooking[];
};



export async function fetchCleaners(params: CleanersQueryParams = {}) {
  const { data } = await apiClient.get<{ data: CleanersResponse }>(
    "/admin/cleaners",
    { params },
  );
  return data.data;
}

export async function fetchCleanerById(id: string) {
  const { data } = await apiClient.get<{ data: { cleaner: CleanerDetail } }>(
    `/admin/cleaners/${id}`,
  );
  return data.data.cleaner;
}

export async function approveCleaner(id: string) {
  const { data } = await apiClient.put(`/admin/cleaners/${id}/approve`);
  return data;
}

export async function rejectCleaner(id: string, payload: { reason: string }) {
  const { data } = await apiClient.put(
    `/admin/cleaners/${id}/reject`,
    payload,
  );
  return data;
}

export async function suspendCleaner(id: string, payload: { reason: string }) {
  const { data } = await apiClient.put(
    `/admin/cleaners/${id}/suspend`,
    payload,
  );
  return data;
}

export async function unsuspendCleaner(id: string) {
  const { data } = await apiClient.put(`/admin/cleaners/${id}/unsuspend`);
  return data;
}

export async function adjustCleanerCommission(
  id: string,
  payload: { rate: number; tier_name?: string },
) {
  const { data } = await apiClient.put(
    `/admin/cleaners/${id}/adjust-commission`,
    payload,
  );
  return data;
}

export async function reassignCleanerJobs(id: string) {
  const { data } = await apiClient.post(
    `/admin/cleaners/${id}/reassign-jobs`,
  );
  return data;
}

export async function deleteCleaner(id: string) {
  const { data } = await apiClient.delete(`/admin/cleaners/${id}`);
  return data;
}