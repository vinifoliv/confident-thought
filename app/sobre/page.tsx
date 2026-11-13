import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Flame } from "lucide-react";

export const metadata: Metadata = {
  title: "Sobre",
  description: "Conheça o confident thought, um lar humilde para ideias.",
};

export default function About() {
  return (
    <div className="relative w-full flex-1">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_top,var(--accent-soft),transparent_72%)] opacity-70"
      />

      <div className="relative mx-auto w-full max-w-6xl px-6 pb-24 pt-10 sm:pt-14">
        <div className="mx-auto max-w-[68ch]">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft
              className="size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
              strokeWidth={1.75}
              aria-hidden
            />
            Voltar ao início
          </Link>

          <header className="mt-10 border-b border-border pb-10">
            <p className="flex items-center gap-3 font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-primary">
              <Flame className="size-3.5" strokeWidth={1.75} aria-hidden />
              Sobre
            </p>
            <h1 className="mt-5 font-serif text-4xl leading-[1.08] tracking-tight text-balance sm:text-5xl">
              Uma casa feita de palavras.
            </h1>
            <p className="mt-5 max-w-2xl font-serif text-lg italic leading-relaxed text-muted-foreground sm:text-xl">
              O confident thought é um caderno aberto: um lugar para ensaios e
              reflexões que merecem tempo, silêncio e alguma curiosidade.
            </p>
          </header>

          <div className="article-prose mt-11">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam
              ornare dapibus justo pretium hendrerit. Praesent at nulla enim.
              Pellentesque fermentum lectus ac nunc luctus, vitae mollis ipsum
              porttitor. Nunc sodales eget lectus vitae pellentesque. Nam neque
              nibh, tincidunt nec ex in, blandit volutpat nisl. Aliquam erat
              volutpat. Morbi mi mi, eleifend vitae malesuada non, rutrum eget
              sapien. Curabitur risus lorem, dapibus sit amet elementum eu,
              placerat a eros. Nunc laoreet blandit lacinia. Nunc enim erat,
              vestibulum nec pretium at, tristique vitae nunc. Aliquam eu
              imperdiet ante, id varius felis. Sed venenatis enim ut ligula
              luctus viverra. Cras efficitur elit dui, ac ultrices eros lacinia
              eu. Nulla nec lorem nunc.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam
              ornare dapibus justo pretium hendrerit. Praesent at nulla enim.
              Pellentesque fermentum lectus ac nunc luctus, vitae mollis ipsum
              porttitor. Nunc sodales eget lectus vitae pellentesque. Nam neque
              nibh, tincidunt nec ex in, blandit volutpat nisl. Aliquam erat
              volutpat. Morbi mi mi, eleifend vitae malesuada non, rutrum eget
              sapien. Curabitur risus lorem, dapibus sit amet elementum eu,
              placerat a eros. Nunc laoreet blandit lacinia. Nunc enim erat,
              vestibulum nec pretium at, tristique vitae nunc. Aliquam eu
              imperdiet ante, id varius felis. Sed venenatis enim ut ligula
              luctus viverra. Cras efficitur elit dui, ac ultrices eros lacinia
              eu. Nulla nec lorem nunc.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam
              ornare dapibus justo pretium hendrerit. Praesent at nulla enim.
              Pellentesque fermentum lectus ac nunc luctus, vitae mollis ipsum
              porttitor. Nunc sodales eget lectus vitae pellentesque. Nam neque
              nibh, tincidunt nec ex in, blandit volutpat nisl. Aliquam erat
              volutpat. Morbi mi mi, eleifend vitae malesuada non, rutrum eget
              sapien. Curabitur risus lorem, dapibus sit amet elementum eu,
              placerat a eros. Nunc laoreet blandit lacinia. Nunc enim erat,
              vestibulum nec pretium at, tristique vitae nunc. Aliquam eu
              imperdiet ante, id varius felis. Sed venenatis enim ut ligula
              luctus viverra. Cras efficitur elit dui, ac ultrices eros lacinia
              eu. Nulla nec lorem nunc.
            </p>
          </div>

          <footer className="mt-16 flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-3 font-sans text-sm text-muted-foreground">
              <span className="flex size-9 items-center justify-center rounded-full bg-accent-soft text-primary">
                <Flame className="size-4" strokeWidth={1.75} aria-hidden />
              </span>
              Obrigado pela visita.
            </p>
            <Link
              href="/#escritos"
              className="inline-flex items-center gap-2 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-primary transition-colors hover:text-primary-hover"
            >
              Ler os escritos
            </Link>
          </footer>
        </div>
      </div>
    </div>
  );
}
