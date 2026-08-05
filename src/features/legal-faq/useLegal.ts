import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createFAQ,
  deleteFAQ,
  getLegalPage,
  listFAQs,
  listLegalPages,
  updateFAQ,
  updateLegalPage,
  type CreateFAQPayload,
  type ListFAQsParams,
  type UpdateFAQPayload,
  type UpdateLegalPagePayload,
} from "./legalApi";

export const legalKeys = {
  all: ["admin-legal-pages"] as const,
  page: (slug: string) => ["admin-legal-pages", "page", slug] as const,
};

export const faqKeys = {
  all: ["admin-faq-items"] as const,
  list: (params: ListFAQsParams) => ["admin-faq-items", "list", params] as const,
};

export function useLegalPages() {
  return useQuery({
    queryKey: legalKeys.all,
    queryFn: listLegalPages,
  });
}

export function useLegalPage(slug: string | null) {
  return useQuery({
    queryKey: slug ? legalKeys.page(slug) : ["admin-legal-pages", "page", "idle"],
    queryFn: () => (slug ? getLegalPage(slug) : Promise.resolve(null)),
    enabled: Boolean(slug),
  });
}

export function useUpdateLegalPage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ slug, payload }: { slug: string; payload: UpdateLegalPagePayload }) =>
      updateLegalPage(slug, payload),
    onSuccess: (_, variables) => {
      qc.invalidateQueries({ queryKey: legalKeys.all });
      qc.invalidateQueries({ queryKey: legalKeys.page(variables.slug) });
    },
  });
}

export function useFAQs(params: ListFAQsParams = {}) {
  return useQuery({
    queryKey: faqKeys.list(params),
    queryFn: () => listFAQs(params),
  });
}

export function useCreateFAQ() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateFAQPayload) => createFAQ(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: faqKeys.all });
    },
  });
}

export function useUpdateFAQ() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateFAQPayload }) =>
      updateFAQ(id, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: faqKeys.all });
    },
  });
}

export function useDeleteFAQ() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteFAQ(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: faqKeys.all });
    },
  });
}
