import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Flame } from "lucide-react";
import { getPostBySlug, getPosts } from "@/libs/posts";
import { formatDate } from "@/utils/date";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) return { title: "Escrito não encontrado" };

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      locale: "pt_BR",
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  const posts = getPosts();
  const index = posts.findIndex((item) => item.slug === slug);
  const next =
    index >= 0 && posts.length > 1
      ? posts[(index + 1) % posts.length]
      : undefined;

  return (
    <div className="relative w-full flex-1">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_top,var(--accent-soft),transparent_72%)] opacity-70"
      />

      <div className="relative mx-auto w-full max-w-6xl px-6 pb-24 pt-10 sm:pt-14">
        <div className="mx-auto max-w-[68ch]">
          <Link
            href="/#escritos"
            className="group inline-flex items-center gap-2 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft
              className="size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
              strokeWidth={1.75}
              aria-hidden
            />
            Todos os escritos
          </Link>

          <article>
            <header className="mt-10 border-b border-border pb-10">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                <span className="text-primary">Escrito</span>
                <span aria-hidden className="size-1 rounded-full bg-primary/50" />
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-3" strokeWidth={1.75} aria-hidden />
                  {post.readingTime} min de leitura
                </span>
              </div>

              <h1 className="mt-6 font-serif text-4xl leading-[1.08] tracking-tight text-balance sm:text-5xl">
                {post.title}
              </h1>

              {post.description && (
                <p className="mt-5 max-w-2xl font-serif text-lg italic leading-relaxed text-muted-foreground sm:text-xl">
                  {post.description}
                </p>
              )}
            </header>

            <div
              className="article-prose mt-11"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <footer className="mt-16 flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-3 font-sans text-sm text-muted-foreground">
                <span className="flex size-9 items-center justify-center rounded-full bg-accent-soft text-primary">
                  <Flame className="size-4" strokeWidth={1.75} aria-hidden />
                </span>
                Obrigado por ler até aqui.
              </p>
              <Link
                href="/"
                className="group inline-flex items-center gap-2 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-primary"
              >
                Voltar ao início
                <ArrowRight
                  className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                  aria-hidden
                />
              </Link>
            </footer>
          </article>

          {next && (
            <Link
              href={`/posts/${next.slug}`}
              className="group mt-10 flex flex-col gap-3 rounded-3xl border border-border bg-card/60 p-6 transition-colors duration-300 hover:border-primary/30 hover:bg-accent-soft/40 sm:p-8"
            >
              <span className="font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
                Continue lendo
              </span>
              <span className="flex items-start justify-between gap-6">
                <span className="font-serif text-2xl leading-snug tracking-tight transition-colors duration-300 group-hover:text-primary">
                  {next.title}
                </span>
                <span className="mt-1 flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-background">
                  <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden />
                </span>
              </span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
