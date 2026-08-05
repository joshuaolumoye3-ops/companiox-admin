import { useEffect } from "react";
import { X, Download, FileText } from "lucide-react";
import type { CleanerDocument } from "@/features/cleaners/cleanersApi";

export function DocumentViewerModal({
  document,
  onClose,
}: {
  document: CleanerDocument;
  onClose: () => void;
}) {
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const isImage = document.mime_type.startsWith("image/");
  const isPdf = document.mime_type === "application/pdf";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl bg-surface"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border p-4">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-text-primary">
              {document.original_filename}
            </p>
            <p className="text-xs text-text-muted">
              {document.document_type.replace(/_/g, " ")} ·{" "}
              {(document.file_size_bytes / 1024).toFixed(0)} KB
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={document.file_url}
              target="_blank"
              rel="noopener noreferrer"
              download={document.original_filename}
              className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-text-secondary hover:bg-surface-muted"
            >
              <Download size={14} />
              Download
            </a>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-text-secondary hover:bg-surface-muted"
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-surface-muted p-4">
          {isImage ? (
            <img
              src={document.file_url}
              alt={document.original_filename}
              className="mx-auto max-h-[70vh] rounded-lg object-contain"
            />
          ) : isPdf ? (
            <iframe
              src={document.file_url}
              title={document.original_filename}
              className="h-[70vh] w-full rounded-lg bg-white"
            />
          ) : (
            <div className="flex h-64 flex-col items-center justify-center gap-3 text-text-secondary">
              <FileText size={32} />
              <p className="text-sm">Preview not available for this file type.</p>
              <a
                href={document.file_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-brand-blue hover:underline"
              >
                Open in new tab
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}