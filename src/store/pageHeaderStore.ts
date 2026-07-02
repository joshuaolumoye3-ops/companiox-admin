import { create } from "zustand";
import type { StatusTone } from "@/components/ui/StatusBadge";

export type Breadcrumb = { label: string; to?: string };
export type HeaderBadge = { label: string; tone: StatusTone };

type PageHeaderState = {
  breadcrumbs: Breadcrumb[] | null;
  badge: HeaderBadge | null;
  setPageHeader: (
    breadcrumbs: Breadcrumb[],
    badge?: HeaderBadge | null,
  ) => void;
  clearPageHeader: () => void;
};

export const usePageHeaderStore = create<PageHeaderState>((set) => ({
  breadcrumbs: null,
  badge: null,
  setPageHeader: (breadcrumbs, badge = null) => set({ breadcrumbs, badge }),
  clearPageHeader: () => set({ breadcrumbs: null, badge: null }),
}));
