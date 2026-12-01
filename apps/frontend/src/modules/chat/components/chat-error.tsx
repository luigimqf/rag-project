import { AlertCircleIcon, RotateCcwIcon } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/ui/alert";
import { Button } from "@/ui/button";

type ChatErrorProps = {
  onRetry: () => void;
};

export function ChatError({ onRetry }: ChatErrorProps) {
  return (
    <Alert variant="destructive">
      <AlertCircleIcon />
      <AlertTitle>Não foi possível obter a resposta</AlertTitle>
      <AlertDescription className="flex flex-col items-start gap-3">
        <p>
          Houve um problema ao consultar os documentos. Verifique sua conexão e tente novamente.
        </p>
        <Button variant="outline" size="sm" onClick={onRetry}>
          <RotateCcwIcon />
          Tentar novamente
        </Button>
      </AlertDescription>
    </Alert>
  );
}
