import { apiClient } from "@/lib/apiClient";
import type { AdminUser } from "@/store/authStore";

type LoginResponse = {
  success: boolean;
  message: string;
  data: {
    access_token: string;
    refresh_token: string;
    user: {
      id: string;
      name: string;
      full_name: string;
      email: string;
      role: string;
      phone: string;
      is_active: boolean;
      email_verified: boolean;
    };
  };
};

export async function loginRequest(email: string, password: string) {
  const { data } = await apiClient.post<LoginResponse>("/auth/login", {
    email,
    password,
  });
  return data.data;
}

export function mapUserToAdmin(user: LoginResponse["data"]["user"]): AdminUser {
  return {
    id: user.id,
    name: user.name,
    full_name: user.full_name,
    email: user.email,
    role: user.role,
    phone: user.phone,
    is_active: user.is_active,
    email_verified: user.email_verified,
  };
}