import { apiClient } from "@/lib/apiClient";

export type AdminBooking = {
  id: string;
  client_name: string;
  cleaner_name?: string;
  service_name: string;
  scheduled_date: string;
  scheduled_time: string;
  status: string;
  total_price: number;
  created_at: string;
};

export type AdminBookingsMeta = {
  limit: number;
  page: number;
  total: number;
  total_pages: number;
};

export type AdminBookingsResponse = {
  items: AdminBooking[];
  meta: AdminBookingsMeta;
};

export type BookingsQueryParams = {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
};

export type BookingStatusLog = {
  id: string;
  booking_id: string;
  from_status: string;
  to_status: string;
  reason: string;
  actor: string;
  created_at: string;
};

export type BookingDetailResponse = {
  address: {
    id: string;
    label: string;
    address_line1: string;
    address_line2: string;
    city: string;
    state: string;
    postal_code: string;
    country: string;
    lat: number;
    lng: number;
    is_default: boolean;
  } | null;
  booking: {
    id: string;
    client_id: string;
    service_id: string;
    address_id: string;
    status: string;
    scheduled_date: string;
    scheduled_time: string;
    frequency: string;
    base_price: number;
    extras_total: number;
    promo_discount: number;
    total_price: number;
    payment_id: string;
    commission_rate?: number;
    commission_breakdown?: {
      loyal_provider: {
        amount: number;
        percentage: number;
      };
      standard: {
        amount: number;
        percentage: number;
      };
      top_provider: {
        amount: number;
        percentage: number;
      };
    };
    created_at: string;
    updated_at: string;
  };
  cleaner: {
    id: string;
    full_name: string;
    email: string;
    phone: string;
    profile_photo_url?: string;
  } | null;
  client: {
    id: string;
    email: string;
    full_name: string;
    phone: string;
    role: string;
    email_verified: boolean;
    is_active: boolean;
    profile_photo_url?: string;
  };
  payment: {
    id: string;
    booking_id: string;
    client_id: string;
    payment_method_id: string;
    amount: number;
    status: string;
    provider: string;
    held_for_payout: boolean;
    created_at: string;
    updated_at: string;
  } | null;
  refunds: {
    id: string;
    booking_id: string;
    payment_id: string;
    amount: number;
    fee_deducted: number;
    reason: string;
    status: string;
    created_at: string;
    updated_at: string;
  }[];
  review: any | null;
  service: {
    id: string;
    name: string;
    description: string;
    base_price: number;
    icon_url: string;
    category: string;
    is_active: boolean;
  };
  status_logs: BookingStatusLog[];
  applied_tier?: string;
  platform_percentage?: number;
  platform_amount?: number;
  cleaner_net_amount?: number;
  commission_breakdown?: {
    standard: {
      amount: number;
      percentage: number;
    };
    loyal_provider: {
      amount: number;
      percentage: number;
    };
    top_provider: {
      amount: number;
      percentage: number;
    };
  };
  currency?: string;
};

export async function fetchBookings(params: BookingsQueryParams = {}) {
  const { data } = await apiClient.get<{ data: AdminBookingsResponse }>(
    "/admin/bookings",
    { params },
  );
  return data.data;
}

export async function fetchBookingById(id: string) {
  const { data } = await apiClient.get<{ data: BookingDetailResponse }>(
    `/admin/bookings/${id}`,
  );
  return data.data;
}

export async function overrideBookingStatus(
  id: string,
  payload: { new_status: string; reason: string },
) {
  const { data } = await apiClient.post(
    `/admin/bookings/${id}/override-status`,
    payload,
  );
  return data;
}

export async function overrideBookingCleaner(
  id: string,
  payload: { cleaner_id: string; reason: string },
) {
  const { data } = await apiClient.post(
    `/admin/bookings/${id}/override-cleaner`,
    payload,
  );
  return data;
}

export async function deleteBooking(id: string, payload: { reason: string }) {
  const { data } = await apiClient.post(
    `/admin/bookings/${id}/delete`,
    payload,
  );
  return data;
}

export async function requestBookingRefundDetails(
  id: string,
  payload: { reason: string },
) {
  const { data } = await apiClient.post(
    `/admin/bookings/${id}/request-refund-details`,
    payload,
  );
  return data;
}

export async function forceCancelBooking(
  id: string,
  payload: { reason: string; refund_amount?: number },
) {
  const { data } = await apiClient.post(
    `/admin/bookings/${id}/force-cancel`,
    payload,
  );
  return data;
}

export type RefundRecord = {
  id: string;
  booking_id: string;
  payment_id: string;
  amount: number;
  fee_deducted: number;
  reason: string;
  status: string;
  created_at: string;
  updated_at: string;
};

export async function issueBookingRefund(
  id: string,
  payload: { amount: number; reason: string },
) {
  const { data } = await apiClient.post<{ data: RefundRecord }>(
    `/admin/bookings/${id}/issue-refund`,
    payload,
  );
  return data.data;
}