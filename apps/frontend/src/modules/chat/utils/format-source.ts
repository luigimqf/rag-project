import type { Source } from "../types/chat";
import { getFilterOptionLabel } from "./filters";

export function formatSourceTitle(fileName: string) {
  const [company, docType, year, period] = fileName.replace(/\.pdf$/i, "").split("_");

  if (!company || !docType || !year) {
    return fileName;
  }

  const periodLabel = period ? `${period.toUpperCase()} ${year}` : year;

  return [
    getFilterOptionLabel("company", company),
    getFilterOptionLabel("docType", docType),
    periodLabel,
  ].join(" · ");
}

export function formatSourceLabel(source: Source) {
  return `${formatSourceTitle(source.fileName)} · p. ${source.page}`;
}
