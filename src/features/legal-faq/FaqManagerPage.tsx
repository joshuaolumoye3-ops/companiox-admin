import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import {
  Pencil,
  Trash2,
  Plus,
  Package,
  CreditCard,
  Sparkles,
  UserCircle,
} from "lucide-react";
import type { FAQItem } from "./types";
import {
  useFAQs,
  useCreateFAQ,
  useUpdateFAQ,
  useDeleteFAQ,
} from "./useLegal";

// local FaqItem type removed; using API `FAQItem` from types.ts

const CATEGORIES = [
  "All",
  "Bookings",
  "Payments",
  "Cleaners",
  "Account",
] as const;

const CATEGORY_ICONS: Record<string, typeof Package> = {
  Bookings: Package,
  Payments: CreditCard,
  Cleaners: Sparkles,
  Account: UserCircle,
};

// data-driven via API

function LegalFaqTabs() {
  return (
    <div className="flex items-center gap-2">
      <Link
        to="/legal-faq"
        className="rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
      >
        Legal Pages
      </Link>
      <Link
        to="/legal-faq/faq"
        className="rounded-lg bg-brand-blue px-3 py-2 text-sm font-semibold text-white"
      >
        FAQ Manager
      </Link>
    </div>
  );
}

export function FaqManagerPage() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const { data: faqData } = useFAQs({ page: 1, limit: 200 });
  const items: FAQItem[] = faqData?.items ?? [];

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = items.find((f) => f.id === selectedId) ?? items[0] ?? null;

  const [category, setCategory] = useState(selected?.category ?? "Bookings");
  const [question, setQuestion] = useState(selected?.question ?? "");
  const [answer, setAnswer] = useState(selected?.answer ?? "");
  const [sortOrder, setSortOrder] = useState(String(selected?.display_order ?? 1));
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  const createMutation = useCreateFAQ();
  const updateMutation = useUpdateFAQ();
  const deleteMutation = useDeleteFAQ();

  useEffect(() => {
    if (!selectedId && items.length > 0) {
      setSelectedId(items[0].id);
    }
  }, [items, selectedId]);

  useEffect(() => {
    setCategory(selected?.category ?? "Bookings");
    setQuestion(selected?.question ?? "");
    setAnswer(selected?.answer ?? "");
    setSortOrder(String(selected?.display_order ?? 1));
    setSaveError(null);
  }, [selected]);

  function selectItem(item: FAQItem) {
    setSelectedId(item.id);
  }

  async function handleAdd(cat: string) {
    setSaveError(null);
    try {
      const created = await createMutation.mutateAsync({
        question: "New question",
        answer: "New answer",
        category: cat,
        display_order: 999,
      });
      setSelectedId(created.id);
      setQuestion(created.question ?? "");
      setAnswer(created.answer ?? "");
      setCategory(created.category ?? cat);
      setSortOrder(String(created.display_order ?? 999));
      setSaveSuccess("FAQ created.");
      window.setTimeout(() => setSaveSuccess(null), 3000);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Failed to create FAQ.");
    }
  }

  async function handleSave() {
    setSaveError(null);
    if (!selectedId) return;
    try {
      await updateMutation.mutateAsync({
        id: selectedId,
        payload: {
          question: question.trim() || undefined,
          answer: answer.trim() || undefined,
          category,
          display_order: Number(sortOrder) || 0,
        },
      });
      setSaveSuccess("FAQ saved.");
      window.setTimeout(() => setSaveSuccess(null), 3000);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Failed to save FAQ.");
    }
  }

  async function handleDelete() {
    setSaveError(null);
    if (!selectedId) return;
    try {
      await deleteMutation.mutateAsync(selectedId);
      setSelectedId(null);
      setSaveSuccess("FAQ deleted.");
      window.setTimeout(() => setSaveSuccess(null), 3000);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Failed to delete FAQ.");
    }
  }

  const categoriesToShow =
    activeCategory === "All"
      ? ["Bookings", "Payments", "Cleaners", "Account"]
      : [activeCategory];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">
            FAQ Management
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            {items.length} FAQ items across 4 categories
          </p>
        </div>
        <LegalFaqTabs />
      </div>

      <div className="flex items-center gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActiveCategory(c)}
            className={clsx(
              "rounded-2xl px-3 py-2 text-sm font-medium transition-colors",
              activeCategory === c
                ? "bg-brand-blue text-white"
                : "border border-border bg-surface text-text-secondary hover:bg-surface-muted",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-5">
          {categoriesToShow.map((cat) => {
            const itemsForCat = items.filter((f) => f.category === cat).sort(
              (a, b) => (a.display_order ?? 0) - (b.display_order ?? 0),
            );
            const Icon = CATEGORY_ICONS[cat];
            return (
              <div
                key={cat}
                className="rounded-xl bg-surface border border-border"
              >
                <div className="flex items-center justify-between border-b border-border p-5 pb-4">
                  <h3 className="flex items-center gap-2 font-semibold text-text-primary">
                    <Icon size={16} className="text-text-secondary" />
                    {cat} — {itemsForCat.length} item{itemsForCat.length !== 1 ? "s" : ""}
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleAdd(cat)}
                    className="flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-sm font-medium text-text-secondary hover:bg-surface-muted"
                  >
                    <Plus size={14} />
                    Add
                  </button>
                </div>
                <div className="divide-y divide-border">
                  {itemsForCat.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => selectItem(item)}
                      className={clsx(
                        "cursor-pointer p-5 transition-colors",
                        item.id === selectedId ? "bg-sky-50" : "hover:bg-surface-muted",
                      )}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="font-medium text-text-primary">{item.question}</p>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              selectItem(item);
                            }}
                            className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-50 text-warning hover:bg-amber-100"
                          >
                            <Pencil size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedId(item.id);
                              handleDelete();
                            }}
                            className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-50 text-danger hover:bg-red-100"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                      <p className="mt-1.5 text-sm text-text-secondary">{item.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-xl bg-surface border border-border p-5 lg:sticky lg:top-6 lg:self-start">
          <h3 className="mb-4 font-semibold text-text-primary">
            Edit FAQ Item
          </h3>

          <div className="space-y-4">
            {saveSuccess && (
              <div className="mb-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
                {saveSuccess}
              </div>
            )}
            {saveError && (
              <div className="mb-3 rounded-lg border border-danger bg-red-50 p-3 text-sm text-danger">
                {saveError}
              </div>
            )}
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              >
                <option>Bookings</option>
                <option>Payments</option>
                <option>Cleaners</option>
                <option>Account</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Question
              </label>
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                className="w-full rounded-lg border border-brand-blue px-3 py-2.5 text-sm text-text-primary outline-none focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Answer
              </label>
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                rows={5}
                className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Sort Order
              </label>
              <input
                type="text"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleSave}
                disabled={updateMutation.isPending}
                className="flex-1 rounded-lg bg-brand-blue py-2.5 text-sm font-semibold text-white hover:bg-brand-blue-dark disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {updateMutation.isPending ? "Saving…" : "Save"}
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleteMutation.isPending}
                className="rounded-lg bg-red-50 px-5 py-2.5 text-sm font-semibold text-danger hover:bg-red-100 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {deleteMutation.isPending ? "Deleting…" : "Delete"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
