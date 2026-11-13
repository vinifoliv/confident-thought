import Link from "next/link";
import { ArrowLeft, Flame } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative flex flex-1 items-center justify-center overflow-hidden px-6 py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--accent-soft),transparent_70%)] opacity-70"
      />

      <div className="relative flex max-w-md flex-col items-center text-center">
        <span className="flex size-16 items-center justify-center rounded-full border border-border bg-card text-primary shadow-[0_24px_60px_-45px_rgba(88,48,20,0.5)]">
          <Flame className="size-7" strokeWidth={1.25} aria-hidden />
        </span>

        <p className="mt-8 font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-primary">
          Erro 404
        </p>
        <h1 className="mt-4 font-serif text-4xl tracking-tight text-balance sm:text-5xl">
          Esta página se apagou.
        </h1>
        <p className="mt-4 font-sans text-sm leading-relaxed text-muted-foreground">
          A chama continua acesa, mas o texto que você procura não está mais
          aqui. Talvez nunca tenha estado.
        </p>

        <Link
          href="/"
          className="group mt-8 inline-flex items-center gap-2.5 rounded-full bg-foreground px-6 py-3.5 font-sans text-sm font-medium text-background transition-colors duration-300 hover:bg-primary"
        >
          <ArrowLeft
            className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5"
            strokeWidth={1.75}
            aria-hidden
          />
          Voltar ao início
        </Link>
      </div>
    </div>
  );
}
