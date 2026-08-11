import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

type CurrencyState = {
  currency: string;
  setCurrency: (currency: string) => void;
  resetCurrency: () => void;
};

export const useCurrencyStore = create<CurrencyState>()(
  persist(
    (set) => ({
      currency: "EUR",
      setCurrency: (currency) =>
        set({ currency: currency?.trim() || "EUR" }),
      resetCurrency: () => set({ currency: "EUR" }),
    }),
    {
      name: "admin-currency-store",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
