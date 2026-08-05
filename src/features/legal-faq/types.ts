import type { ApiItemResponse, ApiListResponse } from "@/features/services/types";

export type LegalPage = {
  id: string;
  slug: string;
  title: string;
  version: number;
  is_published: boolean;
  updated_at: string;
  content?: string;
};

export type FAQItem = {
  id: string;
  question: string;
  answer: string;
  category: string;
  display_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type LegalPagesResponse = ApiItemResponse<{ items: LegalPage[] }>;
export type LegalPageResponse = ApiItemResponse<LegalPage>;
export type FAQListResponse = ApiListResponse<FAQItem>;
export type FAQItemResponse = ApiItemResponse<FAQItem>;
