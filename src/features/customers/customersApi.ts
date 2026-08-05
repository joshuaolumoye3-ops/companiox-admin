import { apiClient } from "@/lib/apiClient";

export type AdminCustomer = {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  is_active: boolean;
  total_bookings_count: number;
  total_spent: number;
  created_at: string;
};

export type CustomersMeta = {
  page: number;
  limit: number;
  total: number;
  total_pages: number;
};

export type CustomersResponse = {
  items: AdminCustomer[];
  meta: CustomersMeta;
};

export type CustomersQueryParams = {
  page?: number;
  limit?: number;
  status?: "active" | "suspended";
  search?: string;
};

export type CustomerBooking = {
  id: string;
  service_name: string;
  cleaner_name?: string | null;
  scheduled_date: string;
  status: string;
  total_price: number;
  created_at?: string;
};

export type CustomerAddress = {
  id: string;
  label?: string;
  address_line1?: string;
  address_line2?: string;
  city?: string;
  state?: string;
  postal_code?: string;
  country?: string;
  is_default?: boolean;
};

export type CustomerPaymentMethod = {
  id: string;
  provider?: string;
  last4?: string;
  is_default?: boolean;
  created_at?: string;
};

export type CustomerDetail = {
  id: string;
  full_name: string;
  email: string;
  phone?: string | null;
  is_active: boolean;
  created_at: string;
  last_login_at?: string | null;
  total_bookings_count: number;
  total_spent: number;
  average_review_given?: number | null;
  preferred_service?: string | null;
  saved_addresses_count?: number | null;
  email_verified?: boolean | null;
  notifications_enabled?: boolean | null;
  marketing_opted_in?: boolean | null;
  suspension_reason?: string | null;
  booking_history: CustomerBooking[];
  addresses: CustomerAddress[];
  payment_methods: CustomerPaymentMethod[];
};

export async function fetchAdminCustomers(params: CustomersQueryParams = {}) {
  const { data } = await apiClient.get<{ data: CustomersResponse }>(
    "/admin/customers",
    { params },
  );
  return data.data;
}

export async function fetchAdminCustomerById(id: string) {
  const { data } = await apiClient.get<{ data: CustomerDetail }>(
    `/admin/customers/${id}`,
  );
  return data.data;
}

export async function messageAdminCustomer(
  id: string,
  payload: { title: string; body: string },
) {
  const { data } = await apiClient.post(
    `/admin/customers/${id}/message`,
    payload,
  );
  return data;
}

export async function suspendAdminCustomer(
  id: string,
  payload: { reason: string },
) {
  const { data } = await apiClient.put(
    `/admin/customers/${id}/suspend`,
    payload,
  );
  return data;
}

export async function unsuspendAdminCustomer(
  id: string,
  payload: { notes?: string } = {},
) {
  const { data } = await apiClient.put(
    `/admin/customers/${id}/unsuspend`,
    payload,
  );
  return data;
}

export async function deleteAdminCustomer(
  id: string,
  payload: { reason: string },
) {
  const { data } = await apiClient.delete(`/admin/customers/${id}`, {
    data: payload,
  });
  return data;
}