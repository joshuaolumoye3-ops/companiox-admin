import { apiClient } from "@/lib/apiClient";

export type TransactionStatus =
  | "pending"
  | "held"
  | "captured"
  | "failed"
  | "refunded";

export type AdminTransaction = {
  id: string;
  booking_id: string;
  client_name: string;
  amount: number;
  provider: string;
  provider_reference: string | null;
  status: TransactionStatus;
  held_for_payout: boolean;
  created_at: string;
};

export type TransactionsMeta = {
  page: number;
  limit: number;
  total: number;
  total_pages: number;
};

export type TransactionsResponse = {
  items: AdminTransaction[];
  meta: TransactionsMeta;
};

export type TransactionsQueryParams = {
  page?: number;
  limit?: number;
  status?: TransactionStatus;
  date_from?: string;
  date_to?: string;
  search?: string;
};

export type TransactionBooking = {
  id: string;
  scheduled_date: string;
  service_id: string;
  status: string;
  total_price: number;
};

export type TransactionClient = {
  full_name: string;
  email: string;
};

export type TransactionEarnings = {
  gross: number;
  commission: number;
  net: number;
};

export type TransactionPayment = {
  id: string;
  booking_id: string;
  client_id: string;
  amount: number;
  refundable_amount?: number;
  provider: string;
  provider_reference: string | null;
  status: TransactionStatus;
  held_for_payout: boolean;
  payout_hold_reason: string | null;
  payout_id: string | null;
  created_at: string;
};

export type TransactionRefund = {
  id: string;
  amount: number;
  reason: string;
  status: string;
  created_at: string;
};

export type TransactionDetail = {
  payment: TransactionPayment;
  booking: TransactionBooking;
  client: TransactionClient;
  earnings: TransactionEarnings;
  refunds: TransactionRefund[];
  refundable_amount?: number;
};

export async function fetchAdminTransactions(
  params: TransactionsQueryParams = {},
) {
  const { data } = await apiClient.get<{ data: TransactionsResponse }>(
    "/admin/transactions",
    { params },
  );
  return data.data;
}

export async function fetchAdminTransactionById(id: string) {
  const { data } = await apiClient.get<{ data: TransactionDetail }>(
    `/admin/transactions/${id}`,
  );
  return data.data;
}

export async function releaseTransactionPayout(id: string) {
  const { data } = await apiClient.post(
    `/admin/transactions/${id}/release-payout`,
  );
  return data;
}

export async function holdTransactionPayout(
  id: string,
  payload: { reason: string },
) {
  const { data } = await apiClient.post(
    `/admin/transactions/${id}/hold-payout`,
    payload,
  );
  return data;
}

export async function issueTransactionRefund(
  id: string,
  payload: { amount: number; reason: string },
) {
  const { data } = await apiClient.post(
    `/admin/transactions/${id}/issue-refund`,
    payload,
  );
  return data;
}