import { apiClient } from "@/lib/apiClient";

export type AdminReportType =
  | "bookings"
  | "customers"
  | "cleaners"
  | "transactions"
  | "revenue";
export type AdminReportFormat = "csv" | "pdf";

export interface ExportAdminReportPayload {
  reportType: AdminReportType;
  filters: Record<string, unknown>;
  format: AdminReportFormat;
}

const FILENAME_REGEX = /filename="?(.+?)"?$/i;

function parseFilename(contentDisposition?: string | null) {
  if (!contentDisposition) {
    return null;
  }
  const match = contentDisposition.match(FILENAME_REGEX);
  return match?.[1] ?? null;
}

export async function exportAdminReport(
  payload: ExportAdminReportPayload,
): Promise<{ blob: Blob; filename: string }> {
  const response = await apiClient.post<Blob>(
    "/admin/reports/export",
    {
      report_type: payload.reportType,
      filters: payload.filters,
      format: payload.format,
    },
    {
      responseType: "blob",
    },
  );

  const contentDisposition = response.headers["content-disposition"] as
    | string
    | undefined;
  const filename =
    parseFilename(contentDisposition) ??
    `cleannow_${payload.reportType}.${payload.format}`;

  return { blob: response.data, filename };
}
