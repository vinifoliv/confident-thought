import Link from "next/link";
import { Flame } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-auto overflow-hidden border-t border-border/70">
      <div
        aria-hidden
        className="paper-grain pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-6 py-14 sm:grid-cols-[1.4fr_1fr] sm:items-end">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5">
            <Flame className="size-4 text-primary" strokeWidth={1.75} aria-hidden />
            <span className="font-serif text-2xl font-semibold tracking-tight">
              confident thought<span className="text-primary">.</span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm font-serif text-[15px] italic leading-relaxed text-muted-foreground">
            Um lugar humilde para pensamentos que merecem ser ditos devagar.
          </p>
        </div>

        <div className="flex flex-col gap-5 font-sans text-sm text-muted-foreground sm:items-end">
          <nav aria-label="Navegação do rodapé" className="flex items-center gap-6">
            <Link
              href="/"
              className="transition-colors hover:text-foreground"
            >
              Início
            </Link>
            <Link
              href="/sobre"
              className="transition-colors hover:text-foreground"
            >
              Sobre
            </Link>
            <Link
              href="/#escritos"
              className="transition-colors hover:text-foreground"
            >
              Escritos
            </Link>
          </nav>

          <div className="h-px w-16 bg-border sm:ml-auto" />

          <p className="text-xs tracking-wide">
            © {currentYear} Vinícius Ferreira de Oliveira
          </p>
        </div>
      </div>
    </footer>
  );
}
