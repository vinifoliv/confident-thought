import Link from "next/link";
import { ArrowDownRight, Flame, PenLine } from "lucide-react";
import { PostList } from "@/components/ui/PostList";
import { getPosts } from "@/libs/posts";

export default function Home() {
  const posts = getPosts();

  return (
    <>
      <section className="relative overflow-hidden border-b border-border/70">
        <div aria-hidden className="hero-glow pointer-events-none absolute inset-0" />

        <div className="relative mx-auto grid w-full max-w-6xl gap-16 px-6 pb-20 pt-16 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12 lg:pb-28 lg:pt-24">
          <div className="animate-rise">
            <p className="flex items-center gap-3 font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground">
              <span className="inline-block size-1.5 rounded-full bg-primary" />
              confident thought · desde 2026
            </p>

            <h1 className="mt-7 max-w-2xl font-serif text-5xl leading-[1.04] tracking-tight text-balance sm:text-6xl lg:text-7xl">
              Um lar humilde para{" "}
              <em className="italic text-primary">pensamentos</em> confiantes.
            </h1>

            <p className="mt-7 max-w-xl font-sans text-base leading-relaxed text-muted-foreground sm:text-lg">
              Ensaios, notas e reflexões sobre jogos, linguagem, tecnologia e
              tudo o mais que merece ser pensado duas vezes — com tempo,
              curiosidade e uma boa xícara por perto.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="#escritos"
                className="group inline-flex items-center gap-2.5 rounded-full bg-foreground px-6 py-3.5 font-sans text-sm font-medium text-background transition-colors duration-300 hover:bg-primary"
              >
                Ler os escritos
                <ArrowDownRight
                  className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  strokeWidth={1.75}
                  aria-hidden
                />
              </Link>
              <Link
                href="/sobre"
                className="inline-flex items-center gap-2.5 rounded-full border border-border px-6 py-3.5 font-sans text-sm font-medium text-foreground transition-colors duration-300 hover:border-primary/40 hover:bg-accent-soft/60 hover:text-primary"
              >
                Sobre o blog
              </Link>
            </div>

            <div className="mt-11 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-border/70 pt-7 font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
              <span>
                {posts.length} {posts.length === 1 ? "escrito" : "escritos"}
              </span>
              <span aria-hidden className="size-1 rounded-full bg-primary/50" />
              <span>leitura sem pressa</span>
              <span aria-hidden className="size-1 rounded-full bg-primary/50" />
              <span>pensado devagar</span>
            </div>
          </div>

          <div className="animate-rise-late relative mx-auto w-full max-w-[21rem] sm:max-w-[25rem] lg:mx-0 lg:ml-auto">
            <div className="relative aspect-square">
              <div
                aria-hidden
                className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_45%,var(--accent-soft),transparent_66%)]"
              />
              <div
                aria-hidden
                className="absolute inset-[5%] rounded-full border border-primary/15"
              />
              <div
                aria-hidden
                className="animate-spin-slow absolute inset-[15%] rounded-full border border-dashed border-primary/25"
              />
              <div
                aria-hidden
                className="absolute left-[14%] top-[19%] size-2 rounded-full bg-primary/70"
              />
              <div
                aria-hidden
                className="absolute bottom-[17%] right-[13%] size-1.5 rounded-full bg-primary/40"
              />

              <div className="absolute inset-[27%] flex items-center justify-center rounded-full border border-border bg-card/85 shadow-[0_40px_90px_-45px_rgba(88,48,20,0.55)] backdrop-blur">
                <Flame
                  className="size-16 text-primary sm:size-20"
                  strokeWidth={0.9}
                  aria-hidden
                />
              </div>
            </div>

            <figure className="relative mx-auto -mt-10 w-[min(100%,18.5rem)] rounded-2xl border border-border bg-card/95 p-5 shadow-[0_24px_60px_-45px_rgba(88,48,20,0.5)] backdrop-blur">
              <PenLine
                className="size-3.5 text-primary"
                strokeWidth={1.75}
                aria-hidden
              />
              <blockquote className="mt-2.5 font-serif text-[15px] italic leading-snug text-foreground">
                “Pensar devagar também é uma forma de coragem.”
              </blockquote>
              <figcaption className="mt-3 font-sans text-[9px] font-medium uppercase tracking-[0.26em] text-muted-foreground">
                confident thought
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section
        id="escritos"
        className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-20 sm:py-24"
      >
        <div className="flex flex-col gap-6 border-b border-border pb-9 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-primary">
              Arquivo
            </p>
            <h2 className="mt-3 font-serif text-4xl tracking-tight text-balance sm:text-5xl">
              Últimos escritos
            </h2>
          </div>
          <p className="max-w-xs font-sans text-sm leading-relaxed text-muted-foreground sm:text-right">
            Textos avulsos, sem pauta e sem pressa. Encontre algo que valha uma
            xícara.
          </p>
        </div>

        <div className="mt-9">
          <PostList posts={posts} />
        </div>
      </section>
    </>
  );
}
