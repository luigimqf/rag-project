import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/config/routes";
import { Button } from "@/ui/button";

export function BackToLoginLink() {
  return (
    <Button asChild variant="ghost" className="w-full">
      <Link href={ROUTES.login}>
        <ArrowLeftIcon />
        Voltar para o login
      </Link>
    </Button>
  );
}
