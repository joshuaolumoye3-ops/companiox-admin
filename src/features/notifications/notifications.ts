import { apiClient } from "@/lib/apiClient";
import type {
  ApiListResponse,
  ApiItemResponse,
  NotificationBroadcastHistoryItem,
  SendBroadcastPayload,
  SendBroadcastResult,
} from "@/features/services/types";

export async function sendNotificationBroadcast(
  payload: SendBroadcastPayload,
): Promise<SendBroadcastResult> {
  const { data } = await apiClient.post<ApiItemResponse<SendBroadcastResult>>(
    "/admin/notifications/send",
    payload,
  );
  return data.data;
}

export type ListBroadcastHistoryParams = {
  segment?: string;
  page?: number;
  limit?: number;
};

export async function listNotificationHistory(
  params: ListBroadcastHistoryParams = {},
): Promise<ApiListResponse<NotificationBroadcastHistoryItem>["data"]> {
  const { data } = await apiClient.get<
    ApiListResponse<NotificationBroadcastHistoryItem>
  >("/admin/notifications/history", {
    params: {
      segment: params.segment || undefined,
      page: params.page ?? 1,
      limit: params.limit ?? 20,
    },
  });
  return data.data;
}