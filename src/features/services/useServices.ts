import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  listServices,
  createService,
  updateService,
  deleteService,
  listExtras,
  createExtra,
  updateExtra,
  deleteExtra,
  type ListServicesParams,
  type ListExtrasParams,
  type CreateServicePayload,
  type UpdateServicePayload,
  type CreateExtraPayload,
  type UpdateExtraPayload,
} from "./services";

export const servicesKeys = {
  all: ["admin-services"] as const,
  list: (params: ListServicesParams) =>
    ["admin-services", "list", params] as const,
};

export const extrasKeys = {
  all: ["admin-extras"] as const,
  list: (params: ListExtrasParams) =>
    ["admin-extras", "list", params] as const,
};

export function useServices(params: ListServicesParams = {}) {
  return useQuery({
    queryKey: servicesKeys.list(params),
    queryFn: () => listServices(params),
  });
}

export function useCreateService() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateServicePayload) => createService(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: servicesKeys.all });
    },
  });
}

export function useUpdateService() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateServicePayload;
    }) => updateService(id, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: servicesKeys.all });
    },
  });
}

export function useDeleteService() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason?: string }) =>
      deleteService(id, reason),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: servicesKeys.all });
      qc.invalidateQueries({ queryKey: extrasKeys.all });
    },
  });
}

export function useExtras(params: ListExtrasParams = {}) {
  return useQuery({
    queryKey: extrasKeys.list(params),
    queryFn: () => listExtras(params),
  });
}

export function useCreateExtra() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateExtraPayload) => createExtra(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: extrasKeys.all });
      qc.invalidateQueries({ queryKey: servicesKeys.all }); // extras_count changes
    },
  });
}

export function useUpdateExtra() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateExtraPayload }) =>
      updateExtra(id, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: extrasKeys.all });
    },
  });
}

export function useDeleteExtra() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason?: string }) =>
      deleteExtra(id, reason),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: extrasKeys.all });
      qc.invalidateQueries({ queryKey: servicesKeys.all });
    },
  });
}