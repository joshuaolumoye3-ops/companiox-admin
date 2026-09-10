export type ApiMeta = {
  total: number;
  page: number;
  limit: number;
  total_pages: number;
};

export type ApiListResponse<T> = {
  message: string;
  data: {
    items: T[];
    meta: ApiMeta;
  };
};

export type ApiItemResponse<T> = {
  message: string;
  data: T;
};

export type Service = {
  id: string;
  name: string;
  deutsch_service_name?: string | null;
  deutsch_description?: string | null;
  description: string | null;
  base_price: number;
  icon_url: string | null;
  category: string | null;
  is_active: boolean;
  is_deleted: boolean;
  display_order: number;
  extras_count: number;
  created_at: string;
  updated_at: string;
};

export type Extra = {
  id: string;
  service_id: string;
  service_name: string | null;
  name: string;
  deutsch_extra_name?: string | null;
  description: string | null;
  price: number;
  is_active: boolean;
  is_deleted: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
};

export type NotificationBroadcastHistoryItem = {
  id: string;
  title: string;
  body: string;
  segment: string;
  recipient_count: number;
  sent_by_admin_name: string;
  sent_at: string;
};

export type SendBroadcastPayload = {
  title: string;
  body: string;
  segment: "all_clients" | "all_cleaners" | "all_users" | "specific_user";
  specific_user_id?: string;
};

export type SendBroadcastResult = {
  broadcast_id: string;
  recipient_count: number;
  segment: string;
};