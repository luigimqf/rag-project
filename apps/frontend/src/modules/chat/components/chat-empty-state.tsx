import { Logo } from "@/ui/logo";
import { CHAT_SUGGESTIONS } from "../constants/suggestions";

type ChatEmptyStateProps = {
  onSelectSuggestion: (question: string) => void;
};

export function ChatEmptyState({ onSelectSuggestion }: ChatEmptyStateProps) {
  return (
    <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col items-center justify-center gap-10 px-4 py-10">
      <div className="flex flex-col items-center gap-4 text-center">
        <Logo showName={false} className="[&>span]:size-12 [&>span]:rounded-2xl [&_svg]:size-6" />
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-semibold tracking-tight text-balance">
            Como posso ajudar na sua análise?
          </h2>
          <p className="max-w-md text-sm text-muted-foreground text-pretty">
            Pergunte sobre os documentos de RI do Itaú, Petrobras e WEG. Toda resposta vem
            acompanhada das fontes consultadas.
          </p>
        </div>
      </div>
      <ul className="grid w-full gap-3 sm:grid-cols-2">
        {CHAT_SUGGESTIONS.map(({ id, label, question, icon: Icon }) => (
          <li key={id}>
            <button
              type="button"
              onClick={() => onSelectSuggestion(question)}
              className="flex h-full w-full flex-col items-start gap-2 rounded-xl border bg-card p-4 text-left text-sm transition-colors outline-none hover:bg-muted/60 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <Icon className="size-3.5" />
                {label}
              </span>
              <span className="text-pretty">{question}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
