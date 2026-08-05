import { apiClient } from "@/lib/apiClient";

export type AdminUserRecord = {
  id: string;
  email: string;
  full_name: string;
  phone?: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  email_verified?: boolean | null;
};

export type AdminUsersMeta = {
  page: number;
  limit: number;
  total: number;
  total_pages: number;
};

export type AdminUsersResponse = {
  items: AdminUserRecord[];
  meta: AdminUsersMeta;
};

export type AdminUsersQueryParams = {
  page?: number;
  limit?: number;
  status?: "active" | "suspended";
  search?: string;
};

export async function fetchAdminUsers(params: AdminUsersQueryParams = {}) {
  const { data } = await apiClient.get<{ data: AdminUsersResponse }>(
    "/admin/users",
    { params },
  );
  return data.data;
}

export async function createAdminUser(payload: {
  email: string;
  full_name: string;
  password: string;
  is_active?: boolean;
}) {
  const { data } = await apiClient.post<{ data: AdminUserRecord }>(
    "/admin/users",
    payload,
  );
  return data.data;
}

export async function updateAdminUser(
  id: string,
  payload: {
    email?: string;
    full_name?: string;
    password?: string;
    is_active?: boolean;
  },
) {
  const { data } = await apiClient.put<{ data: AdminUserRecord }>(
    `/admin/users/${id}`,
    payload,
  );
  return data.data;
}

export async function deleteAdminUser(id: string) {
  const { data } = await apiClient.delete<{ data: unknown }>(`/admin/users/${id}`);
  return data.data;
}
