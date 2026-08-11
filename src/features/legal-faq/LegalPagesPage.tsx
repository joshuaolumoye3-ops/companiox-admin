import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import {
  FileText,
  ScrollText,
  ShieldCheck,
  Info,
  Handshake,
  Info as InfoIcon,
} from "lucide-react";
import {
  useLegalPage,
  useLegalPages,
  useUpdateLegalPage,
} from "./useLegal";

type LegalPageNavItem = {
  key: string;
  label: string;
  updated: string;
  icon: typeof FileText;
};

const PAGES: LegalPageNavItem[] = [
  {
    key: "impressum",
    label: "Impressum",
    updated: "Updated 1 Jun 2025",
    icon: FileText,
  },
  {
    key: "agb",
    label: "AGB (Terms)",
    updated: "Updated 1 Jun 2025",
    icon: ScrollText,
  },
  {
    key: "datenschutz",
    label: "Datenschutz",
    updated: "Updated 1 Jun 2025",
    icon: ShieldCheck,
  },
  {
    key: "hinweis",
    label: "Hinweis (Booking)",
    updated: "Updated 1 Jun 2025",
    icon: Info,
  },
  {
    key: "partnervertrag",
    label: "Partnervertrag",
    updated: "Updated 1 Jun 2025",
    icon: Handshake,
  },
];

function LegalFaqTabs() {
  return (
    <div className="flex items-center gap-2">
      <Link
        to="/legal-faq"
        className="rounded-lg bg-brand-blue px-3 py-2 text-sm font-semibold text-white"
      >
        Legal Pages
      </Link>
      <Link
        to="/legal-faq/faq"
        className="rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
      >
        FAQ Manager
      </Link>
    </div>
  );
}

export function LegalPagesPage() {
  const { data: pages, isLoading: pagesLoading, isError: pagesError } = useLegalPages();
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [pageTitle, setPageTitle] = useState("");
  const [pageContent, setPageContent] = useState("");
  const [isPublished, setIsPublished] = useState(true);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);

  const selectedPage = pages?.find((page) => page.slug === selectedSlug) ?? pages?.[0] ?? null;

  const {
    data: pageData,
    isLoading: pageLoading,
    isError: pageError,
  } = useLegalPage(selectedSlug);

  const updatePageMutation = useUpdateLegalPage();

  useEffect(() => {
    if (!selectedSlug && pages && pages.length > 0) {
      setSelectedSlug(pages[0].slug);
    }
  }, [pages, selectedSlug]);

  useEffect(() => {
    if (pageData) {
      setPageTitle(pageData.title);
      setPageContent(pageData.content ?? "");
      setIsPublished(pageData.is_published);
      setSaveError(null);
    }
  }, [pageData]);

  async function handleSave() {
    setSaveError(null);
    if (!selectedSlug) return;

    try {
      await updatePageMutation.mutateAsync({
        slug: selectedSlug,
        payload: {
          title: pageTitle.trim() || undefined,
          content: pageContent.trim() || undefined,
          is_published: isPublished,
        },
      });
      setSaveSuccess("Page saved successfully.");
      window.setTimeout(() => setSaveSuccess(null), 3000);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Failed to save page.");
    }
  }

  const selectedPageMeta = selectedPage;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">Legal Pages</h2>
          <p className="mt-1 text-sm text-text-secondary">
            Edit content displayed in the app and website
          </p>
        </div>
        <LegalFaqTabs />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_2fr]">
        <div className="rounded-xl bg-surface border border-border">
          <h3 className="border-b border-border p-5 pb-4 font-semibold text-text-primary">
            Pages
          </h3>
          <div className="p-2">
            {pagesLoading && (
              <div className="p-5 text-sm text-text-secondary">Loading pages…</div>
            )}
            {pagesError && (
              <div className="p-5 text-sm text-danger">
                Failed to load legal pages.
              </div>
            )}
            {!pagesLoading && !pagesError && pages?.length === 0 && (
              <div className="p-5 text-sm text-text-secondary">
                No legal pages available.
              </div>
            )}

            {!pagesLoading && !pagesError && pages?.map((page) => {
              const Icon = PAGES.find((p) => p.key === page.slug)?.icon ?? FileText;
              const isSelected = page.slug === selectedSlug;
              return (
                <button
                  key={page.slug}
                  type="button"
                  onClick={() => setSelectedSlug(page.slug)}
                  className={clsx(
                    "flex w-full items-start gap-3 rounded-lg px-3 py-3 text-left transition-colors",
                    isSelected ? "bg-brand-blue text-white" : "hover:bg-surface-muted",
                  )}
                >
                  <Icon
                    size={16}
                    className={clsx(
                      "mt-0.5 shrink-0",
                      isSelected ? "text-white" : "text-text-secondary",
                    )}
                  />
                  <div>
                    <p
                      className={clsx(
                        "text-sm font-semibold",
                        isSelected ? "text-white" : "text-text-primary",
                      )}
                    >
                      {page.title}
                    </p>
                    <p
                      className={clsx(
                        "text-xs",
                        isSelected ? "text-white/70" : "text-text-muted",
                      )}
                    >
                      Updated {new Date(page.updated_at).toLocaleDateString()}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl bg-surface border border-border p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-semibold text-text-primary">
                Editing: {selectedPageMeta?.title ?? "Legal page"}
              </h3>
              {selectedPageMeta && (
                <p className="text-xs text-text-muted">
                  slug: {selectedPageMeta.slug} · version {selectedPageMeta.version}
                </p>
              )}
            </div>
            <div className="flex items-center gap-2">
              {/* <button
                type="button"
                className="rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
              >
                Preview in App
              </button> */}
              <button
                type="button"
                onClick={handleSave}
                disabled={updatePageMutation.isPending || pageLoading || !selectedPageMeta}
                className="rounded-lg bg-brand-blue px-4 py-2 text-sm font-semibold text-white hover:bg-brand-blue-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {updatePageMutation.isPending ? "Saving…" : "Save Changes"}
              </button>
            </div>
          </div>

          <div className="mt-4 flex gap-2 rounded-lg bg-sky-50 p-3 text-sm">
            <InfoIcon size={15} className="mt-0.5 shrink-0 text-brand-blue" />
            <p className="text-text-secondary">
              This page is shown in the app under Settings → Legal Notice. Any
              changes are live immediately after saving.
            </p>
          </div>

          {saveSuccess && (
            <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
              {saveSuccess}
            </div>
          )}

          {saveError && (
            <div className="mt-4 rounded-lg border border-danger bg-red-50 p-4 text-sm text-danger">
              {saveError}
            </div>
          )}

          <div className="mt-5 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Page Title
              </label>
              <input
                type="text"
                value={pageTitle}
                onChange={(e) => setPageTitle(e.target.value)}
                disabled={!selectedPageMeta}
                className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Publication Status
              </label>
              <select
                value={isPublished ? "Published" : "Draft"}
                onChange={(e) => setIsPublished(e.target.value === "Published")}
                disabled={!selectedPageMeta}
                className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              >
                <option>Published</option>
                <option>Draft</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Page Content (Markdown supported)
              </label>
              <textarea
                value={pageContent}
                onChange={(e) => setPageContent(e.target.value)}
                rows={10}
                disabled={!selectedPageMeta}
                className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>
          </div>

          {pageError && (
            <div className="mt-4 text-sm text-danger">
              Failed to load selected page content.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
