import type { ReactNode } from "react";
import clsx from "clsx";

export interface ResponsiveTableColumn<T> {
  key: keyof T | string;
  label: string;
  render?: (item: T, index: number) => ReactNode;
  className?: string;
  hideOnMobile?: boolean;
}

export interface ResponsiveTableProps<T> {
  columns: ResponsiveTableColumn<T>[];
  data: T[];
  keyExtractor: (item: T, index: number) => string | number;
  rowLink?: (item: T) => string;
  onRowClick?: (item: T) => void;
  emptyMessage?: string;
}

export function ResponsiveTable<T extends Record<string, any>>({
  columns,
  data,
  keyExtractor,
  rowLink,
  onRowClick,
  emptyMessage = "No data available",
}: ResponsiveTableProps<T>) {
  if (data.length === 0) {
    return (
      <div className="px-5 py-8 text-center text-sm text-text-muted">
        {emptyMessage}
      </div>
    );
  }

  return (
    <>
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-t border-border text-left text-[11px] uppercase tracking-wide text-text-muted">
              {columns.map((col) => (
                <th
                  key={String(col.key)}
                  className={clsx("px-5 py-2 font-semibold", col.className)}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr
                key={keyExtractor(item, index)}
                className={clsx(
                  "border-t border-border",
                  (rowLink || onRowClick) &&
                    "hover:bg-surface-muted cursor-pointer transition-colors",
                )}
                onClick={() => onRowClick?.(item)}
              >
                {columns.map((col) => (
                  <td
                    key={String(col.key)}
                    className={clsx("px-5 py-3", col.className)}
                  >
                    {col.render
                      ? col.render(item, index)
                      : String(item[col.key as keyof T] ?? "")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-3">
        {data.map((item, index) => (
          <div
            key={keyExtractor(item, index)}
            className={clsx(
              "rounded-lg border border-border bg-surface p-4",
              (rowLink || onRowClick) &&
                "cursor-pointer hover:border-brand-blue transition-colors",
            )}
            onClick={() => onRowClick?.(item)}
          >
            <div className="space-y-3">
              {columns
                .filter((col) => !col.hideOnMobile)
                .map((col) => (
                  <div
                    key={String(col.key)}
                    className="flex items-start justify-between gap-2"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                      {col.label}
                    </span>
                    <span className="text-sm font-medium text-text-primary text-right max-w-xs">
                      {col.render
                        ? col.render(item, index)
                        : String(item[col.key as keyof T] ?? "")}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
