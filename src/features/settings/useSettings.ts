import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchPlatformSettings, updatePlatformSettings } from "./settingsApi";

export const settingsKeys = {
  platform: ["admin-settings", "platform"] as const,
};

export function usePlatformSettings() {
  return useQuery({
    queryKey: settingsKeys.platform,
    queryFn: fetchPlatformSettings,
  });
}

export function useUpdatePlatformSettings() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: Parameters<typeof updatePlatformSettings>[0]) =>
      updatePlatformSettings(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: settingsKeys.platform });
    },
  });
}
