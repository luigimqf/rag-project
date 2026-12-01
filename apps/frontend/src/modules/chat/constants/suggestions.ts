import {
  BanknoteIcon,
  FactoryIcon,
  FuelIcon,
  type LucideIcon,
  MessagesSquareIcon,
} from "lucide-react";

type Suggestion = {
  id: string;
  label: string;
  question: string;
  icon: LucideIcon;
};

export const CHAT_SUGGESTIONS: readonly Suggestion[] = [
  {
    id: "itau-net-income",
    label: "Itaú · Resultado",
    question: "Qual foi o lucro líquido recorrente do Itaú no 2º trimestre de 2025?",
    icon: BanknoteIcon,
  },
  {
    id: "petrobras-production",
    label: "Petrobras · Operacional",
    question: "Como evoluiu a produção de petróleo e gás da Petrobras ao longo de 2025?",
    icon: FuelIcon,
  },
  {
    id: "weg-revenue",
    label: "WEG · Receita",
    question:
      "Quais foram os principais destaques da receita líquida da WEG no 3º trimestre de 2024?",
    icon: FactoryIcon,
  },
  {
    id: "itau-call",
    label: "Itaú · Teleconferência",
    question: "O que a gestão do Itaú comentou sobre inadimplência na última teleconferência?",
    icon: MessagesSquareIcon,
  },
];
