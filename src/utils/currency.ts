export function getCurrencySymbol(currency?: string | null) {
  const normalized = (currency ?? "").trim().toUpperCase();
  const symbols: Record<string, string> = {
    NGN: "₦",
    USD: "$",
    EUR: "€",
    GBP: "£",
    CAD: "CA$",
    AUD: "A$",
    CHF: "CHF",
  };

  return symbols[normalized] ?? (normalized || "€");
}

export function formatCurrencyAmount(amount: number, currency?: string | null) {
  const symbol = getCurrencySymbol(currency);
  return `${symbol}${amount.toLocaleString()}`;
}
