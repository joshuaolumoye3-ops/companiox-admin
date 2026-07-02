import { useState } from "react";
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

type FaqItem = {
  id: string;
  category: string;
  question: string;
  answer: string;
  sortOrder: number;
};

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

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "book-service",
    category: "Bookings",
    question: "How do I book a cleaning service?",
    answer:
      "Select a service from the home screen, configure your rooms and extras, choose a date and time, and complete payment. A cleaner will be automatically assigned.",
    sortOrder: 1,
  },
  {
    id: "choose-cleaner",
    category: "Bookings",
    question: "Can I choose my cleaner?",
    answer:
      "No — CleanNow automatically assigns the best available cleaner for your booking. All cleaners are verified and insured professionals.",
    sortOrder: 2,
  },
  {
    id: "cancel-booking",
    category: "Bookings",
    question: "How can I cancel a booking?",
    answer:
      "Go to My Bookings, select the booking, and tap Cancel. Full refund if cancelled more than 24h before. A €10–20 fee applies within 24 hours.",
    sortOrder: 3,
  },
  {
    id: "reschedule-booking",
    category: "Bookings",
    question: "Can I reschedule a booking?",
    answer:
      "Yes, go to My Bookings and select Reschedule. Subject to cleaner availability for the new date and time.",
    sortOrder: 4,
  },
  {
    id: "payment-methods",
    category: "Payments",
    question: "What payment methods are accepted?",
    answer: "We accept all major credit/debit cards and PayPal via Stripe.",
    sortOrder: 1,
  },
  {
    id: "refund-timing",
    category: "Payments",
    question: "How long do refunds take?",
    answer:
      "Refunds are processed within 5–10 business days, depending on your bank.",
    sortOrder: 2,
  },
  {
    id: "become-cleaner",
    category: "Cleaners",
    question: "How do I become a CleanNow cleaner?",
    answer:
      "Apply through the Cleaners app. You'll need a government ID, liability insurance, and a signed partner agreement.",
    sortOrder: 1,
  },
  {
    id: "cleaner-payout-schedule",
    category: "Cleaners",
    question: "When do I get paid?",
    answer:
      "Payouts are processed weekly, every Monday, for jobs completed the prior week.",
    sortOrder: 2,
  },
  {
    id: "delete-account",
    category: "Account",
    question: "How do I delete my account?",
    answer:
      "Go to Settings → Account → Delete Account. This is permanent and complies with GDPR Art. 17.",
    sortOrder: 1,
  },
];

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
  const [selectedId, setSelectedId] = useState(FAQ_ITEMS[0].id);

  const selected = FAQ_ITEMS.find((f) => f.id === selectedId) ?? FAQ_ITEMS[0];

  const [category, setCategory] = useState(selected.category);
  const [question, setQuestion] = useState(selected.question);
  const [answer, setAnswer] = useState(selected.answer);
  const [sortOrder, setSortOrder] = useState(String(selected.sortOrder));

  function selectItem(item: FaqItem) {
    setSelectedId(item.id);
    setCategory(item.category);
    setQuestion(item.question);
    setAnswer(item.answer);
    setSortOrder(String(item.sortOrder));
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
            {FAQ_ITEMS.length} FAQ items across 4 categories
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
            const items = FAQ_ITEMS.filter((f) => f.category === cat).sort(
              (a, b) => a.sortOrder - b.sortOrder,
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
                    {cat} — {items.length} item{items.length !== 1 ? "s" : ""}
                  </h3>
                  <button
                    type="button"
                    className="flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-sm font-medium text-text-secondary hover:bg-surface-muted"
                  >
                    <Plus size={14} />
                    Add
                  </button>
                </div>
                <div className="divide-y divide-border">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => selectItem(item)}
                      className={clsx(
                        "cursor-pointer p-5 transition-colors",
                        item.id === selectedId
                          ? "bg-sky-50"
                          : "hover:bg-surface-muted",
                      )}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="font-medium text-text-primary">
                          {item.question}
                        </p>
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
                            onClick={(e) => e.stopPropagation()}
                            className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-50 text-danger hover:bg-red-100"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                      <p className="mt-1.5 text-sm text-text-secondary">
                        {item.answer}
                      </p>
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
                className="flex-1 rounded-lg bg-brand-blue py-2.5 text-sm font-semibold text-white hover:bg-brand-blue-dark"
              >
                Save
              </button>
              <button
                type="button"
                className="rounded-lg bg-red-50 px-5 py-2.5 text-sm font-semibold text-danger hover:bg-red-100"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
