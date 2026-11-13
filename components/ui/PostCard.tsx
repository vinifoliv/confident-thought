import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { PostHeader } from "@/interfaces/post";
import { formatDateShort } from "@/utils/date";

interface PostCardProps {
  post: PostHeader;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Link
      href={`/posts/${post.slug}`}
      className="group flex flex-col gap-5 px-6 py-7 transition-colors duration-300 hover:bg-accent-soft/45 sm:flex-row sm:items-start sm:gap-8 sm:px-8 sm:py-8"
    >
      <div className="flex shrink-0 items-center gap-3 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground sm:w-32 sm:flex-col sm:items-start sm:gap-2 sm:pt-1.5">
        <time dateTime={post.date}>{formatDateShort(post.date)}</time>
        <span aria-hidden className="hidden h-px w-6 bg-border sm:block" />
        <span className="inline-flex items-center gap-1.5">
          <Clock className="size-3" strokeWidth={1.75} aria-hidden />
          {post.readingTime} min
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="font-serif text-2xl leading-snug tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary sm:text-[1.75rem]">
          {post.title}
        </h3>
        <p className="mt-2.5 max-w-2xl font-sans text-sm leading-relaxed text-muted-foreground">
          {post.description}
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-primary sm:hidden">
          Ler artigo
          <ArrowUpRight className="size-3.5" strokeWidth={2} aria-hidden />
        </span>
      </div>

      <span className="hidden size-11 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-background sm:flex">
        <ArrowUpRight
          className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          strokeWidth={1.75}
          aria-hidden
        />
      </span>
    </Link>
  );
}
