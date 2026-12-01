import {
  Building2Icon,
  CalendarIcon,
  CalendarRangeIcon,
  FileTextIcon,
  type LucideIcon,
} from "lucide-react";
import type { ChatFilterKey, FilterOption } from "../types/chat";

type FilterDefinition = {
  key: ChatFilterKey;
  label: string;
  icon: LucideIcon;
  options: readonly FilterOption[];
};

export const CHAT_FILTERS: readonly FilterDefinition[] = [
  {
    key: "company",
    label: "Empresa",
    icon: Building2Icon,
    options: [
      { value: "itau", label: "Itaú" },
      { value: "petrobras", label: "Petrobras" },
      { value: "weg", label: "WEG" },
    ],
  },
  {
    key: "docType",
    label: "Documento",
    icon: FileTextIcon,
    options: [
      { value: "dfp", label: "DFP" },
      { value: "release", label: "Release de resultados" },
      { value: "transcricao", label: "Transcrição" },
    ],
  },
  {
    key: "fiscalYear",
    label: "Ano",
    icon: CalendarIcon,
    options: [
      { value: "2025", label: "2025" },
      { value: "2024", label: "2024" },
    ],
  },
  {
    key: "fiscalPeriod",
    label: "Trimestre",
    icon: CalendarRangeIcon,
    options: [
      { value: "1t", label: "1º trimestre" },
      { value: "2t", label: "2º trimestre" },
      { value: "3t", label: "3º trimestre" },
      { value: "4t", label: "4º trimestre" },
    ],
  },
];
