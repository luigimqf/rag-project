import type { AskResponse, ChatSession, Message } from "../types/chat";

const HOUR_IN_MS = 60 * 60 * 1000;

const MOCK_SESSION_SEEDS: readonly { id: string; title: string; hoursAgo: number }[] = [
  { id: "s-01", title: "Lucro recorrente do Itaú no 2T25", hoursAgo: 1 },
  { id: "s-02", title: "Produção de petróleo Petrobras 2025", hoursAgo: 5 },
  { id: "s-03", title: "Margem EBITDA da WEG", hoursAgo: 26 },
  { id: "s-04", title: "Guidance de capex da Petrobras", hoursAgo: 72 },
  { id: "s-05", title: "Inadimplência na teleconferência do Itaú", hoursAgo: 120 },
  { id: "s-06", title: "Comparativo de receita WEG 2024 x 2025", hoursAgo: 400 },
  { id: "s-07", title: "Dividendos distribuídos pela Petrobras", hoursAgo: 1200 },
];

export function buildMockSessions(now: Date): ChatSession[] {
  return MOCK_SESSION_SEEDS.map(({ id, title, hoursAgo }) => ({
    id,
    title,
    updatedAt: new Date(now.getTime() - hoursAgo * HOUR_IN_MS).toISOString(),
  }));
}

export const MOCK_ANSWER: NonNullable<AskResponse> = {
  answer:
    "De acordo com o release de resultados do 2º trimestre de 2025, o lucro líquido recorrente gerencial do Itaú apresentou crescimento em relação ao trimestre anterior, sustentado principalmente pela expansão da margem financeira com clientes e pelo controle de despesas [1].\n\nNa teleconferência do mesmo período, a administração destacou a qualidade da carteira de crédito e a manutenção do índice de inadimplência acima de 90 dias em patamar estável [2].",
  sources: [
    { n: 1, chunkId: 1042, fileName: "itau_release_2025_2t.pdf", page: 4 },
    { n: 2, chunkId: 2210, fileName: "itau_transcricao_2025_2t.pdf", page: 7 },
  ],
};

export function buildMockMessages(session: ChatSession): Message[] {
  return [
    {
      id: `${session.id}-m1`,
      role: "user",
      content: session.title,
      createdAt: session.updatedAt,
    },
    {
      id: `${session.id}-m2`,
      role: "assistant",
      kind: "answer",
      content: MOCK_ANSWER.answer,
      sources: MOCK_ANSWER.sources,
      createdAt: session.updatedAt,
    },
  ];
}
