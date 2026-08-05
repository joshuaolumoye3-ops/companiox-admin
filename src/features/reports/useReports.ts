import { useMutation } from "@tanstack/react-query";
import { exportAdminReport, type ExportAdminReportPayload } from "./reportsApi";

export function useExportAdminReport() {
  return useMutation({
    mutationFn: (payload: ExportAdminReportPayload) => exportAdminReport(payload),
  });
}
