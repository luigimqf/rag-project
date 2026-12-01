import { FileTextIcon, QuoteIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { ROUTES } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { Badge } from "@/ui/badge";
import { Logo } from "@/ui/logo";
import { ThemeToggle } from "@/ui/theme-toggle";

type AuthShellProps = {
  children: ReactNode;
};

export function AuthShell({ children }: AuthShellProps) {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col p-6 md:p-10">
        <header className="flex items-center justify-between">
          <Link href={ROUTES.login} aria-label={`${siteConfig.name} — início`}>
            <Logo />
          </Link>
          <ThemeToggle />
        </header>
        <main className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-sm">{children}</div>
        </main>
        <footer className="text-center text-xs text-muted-foreground">
          © {siteConfig.name}. Respostas geradas a partir de documentos públicos de RI.
        </footer>
      </div>
      <AuthShowcase />
    </div>
  );
}

function AuthShowcase() {
  return (
    <aside className="relative hidden overflow-hidden bg-zinc-950 text-zinc-50 lg:flex lg:flex-col lg:justify-between lg:p-12">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--color-zinc-800),transparent_60%)]"
      />
      <div className="relative max-w-md space-y-4">
        <Badge variant="outline" className="border-zinc-700 text-zinc-300">
          Relações com Investidores
        </Badge>
        <h2 className="text-3xl font-semibold tracking-tight text-balance">
          Respostas fundamentadas nos documentos oficiais das empresas.
        </h2>
        <p className="text-zinc-400 text-pretty">{siteConfig.description}</p>
      </div>
      <figure className="relative max-w-md space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 backdrop-blur">
        <QuoteIcon className="size-5 text-zinc-500" />
        <blockquote className="space-y-3 text-sm leading-relaxed">
          <p className="font-medium text-zinc-200">
            Qual foi o lucro líquido recorrente do Itaú no 2º trimestre de 2025?
          </p>
          <p className="text-zinc-400">
            O lucro líquido recorrente gerencial foi destacado no release do trimestre, com
            comparativos contra o trimestre anterior e o mesmo período de 2024 [1].
          </p>
        </blockquote>
        <figcaption className="flex items-center gap-2 text-xs text-zinc-500">
          <FileTextIcon className="size-3.5" />
          [1] Itaú · Release de resultados · 2T 2025 · p. 4
        </figcaption>
      </figure>
    </aside>
  );
}
