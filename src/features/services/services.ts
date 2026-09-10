import { apiClient } from "@/lib/apiClient";
import type {
  ApiListResponse,
  ApiItemResponse,
  Service,
  Extra,
} from "./types";

export type ListServicesParams = {
  search?: string;
  includeDeleted?: boolean;
  page?: number;
  limit?: number;
};

export async function listServices(
  params: ListServicesParams = {},
): Promise<ApiListResponse<Service>["data"]> {
  const { data } = await apiClient.get<ApiListResponse<Service>>(
    "/admin/services",
    {
      params: {
        search: params.search || undefined,
        include_deleted: params.includeDeleted ?? undefined,
        page: params.page ?? 1,
        limit: params.limit ?? 50,
      },
    },
  );
  return data.data;
}

export type CreateServicePayload = {
  name: string;
  description?: string | null;
  base_price: number;
  icon_url?: string | null;
  category?: string | null;
  display_order?: number;
  deutsch_service_name?: string | null;
  deutsch_description?: string | null;
};

export async function createService(
  payload: CreateServicePayload,
): Promise<Service> {
  const { data } = await apiClient.post<ApiItemResponse<Service>>(
    "/admin/services",
    payload,
  );
  return data.data;
}

export type UpdateServicePayload = Partial<{
  name: string;
  description: string | null;
  base_price: number;
  icon_url: string | null;
  category: string | null;
  is_active: boolean;
  display_order: number;
  deutsch_service_name: string | null;
  deutsch_description: string | null;
}>;

export async function updateService(
  id: string,
  payload: UpdateServicePayload,
): Promise<Service> {
  const { data } = await apiClient.put<ApiItemResponse<Service>>(
    `/admin/services/${id}`,
    payload,
  );
  return data.data;
}

export async function deleteService(
  id: string,
  reason?: string,
): Promise<{ id: string; deleted_at: string; warnings?: string[] }> {
  const { data } = await apiClient.delete<
    ApiItemResponse<{ id: string; deleted_at: string; warnings?: string[] }>
  >(`/admin/services/${id}`, { data: { reason } });
  return data.data;
}

// ---- Extras ----

export type ListExtrasParams = {
  search?: string;
  serviceId?: string;
  includeDeleted?: boolean;
  page?: number;
  limit?: number;
};

export async function listExtras(
  params: ListExtrasParams = {},
): Promise<ApiListResponse<Extra>["data"]> {
  const { data } = await apiClient.get<ApiListResponse<Extra>>(
    "/admin/extras",
    {
      params: {
        search: params.search || undefined,
        service_id: params.serviceId || undefined,
        include_deleted: params.includeDeleted ?? undefined,
        page: params.page ?? 1,
        limit: params.limit ?? 100,
      },
    },
  );
  return data.data;
}

export type CreateExtraPayload = {
  service_id: string;
  name: string;
  description?: string | null;
  price: number;
  display_order?: number;
  deutsch_extra_name?: string | null;
};

export async function createExtra(
  payload: CreateExtraPayload,
): Promise<Extra> {
  const { data } = await apiClient.post<ApiItemResponse<Extra>>(
    "/admin/extras",
    payload,
  );
  return data.data;
}

export type UpdateExtraPayload = Partial<{
  name: string;
  description: string | null;
  price: number;
  is_active: boolean;
  display_order: number;
  deutsch_extra_name: string | null;
}>;

export async function updateExtra(
  id: string,
  payload: UpdateExtraPayload,
): Promise<Extra> {
  const { data } = await apiClient.put<ApiItemResponse<Extra>>(
    `/admin/extras/${id}`,
    payload,
  );
  return data.data;
}

export async function deleteExtra(
  id: string,
  reason?: string,
): Promise<{ id: string; deleted_at: string; warnings?: string[] }> {
  const { data } = await apiClient.delete<
    ApiItemResponse<{ id: string; deleted_at: string; warnings?: string[] }>
  >(`/admin/extras/${id}`, { data: { reason } });
  return data.data;
}