import { apiClient } from "@/lib/apiClient";
import type {
  ApiItemResponse,
  ApiListResponse,
} from "@/features/services/types";
import type { FAQItem, LegalPage } from "./types";

export type ListFAQsParams = {
  category?: string;
  is_published?: boolean;
  page?: number;
  limit?: number;
};

export type CreateFAQPayload = {
  question: string;
  answer: string;
  category: string;
  display_order?: number;
  is_published?: boolean;
};

export type UpdateFAQPayload = Partial<{
  question: string;
  answer: string;
  category: string;
  display_order: number;
  is_published: boolean;
}>;

export type UpdateLegalPagePayload = {
  title?: string | null;
  content?: string | null;
  is_published?: boolean;
};

export async function listLegalPages(): Promise<LegalPage[]> {
  const { data } = await apiClient.get<ApiItemResponse<{ items: LegalPage[] }>>(
    "/admin/legal",
  );
  return data.data.items;
}

export async function getLegalPage(slug: string): Promise<LegalPage> {
  const { data } = await apiClient.get<ApiItemResponse<LegalPage>>(
    `/legal/${slug}`,
  );
  return data.data;
}

export async function updateLegalPage(
  slug: string,
  payload: UpdateLegalPagePayload,
): Promise<LegalPage> {
  const { data } = await apiClient.put<ApiItemResponse<LegalPage>>(
    `/admin/legal/${slug}`,
    payload,
  );
  return data.data;
}

export async function listFAQs(
  params: ListFAQsParams = {},
): Promise<ApiListResponse<FAQItem>["data"]> {
  const { data } = await apiClient.get<ApiListResponse<FAQItem>>(
    "/admin/faq",
    {
      params: {
        category: params.category || undefined,
        is_published: params.is_published,
        page: params.page ?? 1,
        limit: params.limit ?? 100,
      },
    },
  );
  return data.data;
}

export async function createFAQ(
  payload: CreateFAQPayload,
): Promise<FAQItem> {
  const { data } = await apiClient.post<ApiItemResponse<FAQItem>>(
    "/admin/faq",
    payload,
  );
  return data.data;
}

export async function updateFAQ(
  id: string,
  payload: UpdateFAQPayload,
): Promise<FAQItem> {
  const { data } = await apiClient.put<ApiItemResponse<FAQItem>>(
    `/admin/faq/${id}`,
    payload,
  );
  return data.data;
}

export async function deleteFAQ(id: string): Promise<void> {
  await apiClient.delete<ApiItemResponse<null>>(`/admin/faq/${id}`);
}
