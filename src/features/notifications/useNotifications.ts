import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  sendNotificationBroadcast,
  listNotificationHistory,
  type ListBroadcastHistoryParams,
} from "./notifications";
import type { SendBroadcastPayload } from "@/features/services/types";

export const notificationHistoryKeys = {
  all: ["admin-notification-history"] as const,
  list: (params: ListBroadcastHistoryParams) =>
    ["admin-notification-history", "list", params] as const,
};

export function useNotificationHistory(
  params: ListBroadcastHistoryParams = {},
) {
  return useQuery({
    queryKey: notificationHistoryKeys.list(params),
    queryFn: () => listNotificationHistory(params),
  });
}

export function useSendNotificationBroadcast() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: SendBroadcastPayload) =>
      sendNotificationBroadcast(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: notificationHistoryKeys.all });
    },
  });
}