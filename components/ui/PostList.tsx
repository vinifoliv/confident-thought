"use client";

import { useState } from "react";
import { Flame } from "lucide-react";
import { PostHeader } from "@/interfaces/post";
import { PostCard } from "@/components/ui/PostCard";
import { SearchInput } from "./SearchInput";

interface PostListProps {
  posts: PostHeader[];
}

export function PostList({ posts }: PostListProps) {
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();

  const filtered = query
    ? posts.filter((post) =>
        `${post.title} ${post.description}`.toLowerCase().includes(query),
      )
    : posts;

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput value={search} onChange={setSearch} />
        <p
          aria-live="polite"
          className="font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground"
        >
          {filtered.length} {filtered.length === 1 ? "escrito" : "escritos"}
        </p>
      </div>

      {filtered.length ? (
        <div className="mt-6 overflow-hidden rounded-3xl border border-border bg-card/60 shadow-[0_30px_70px_-60px_rgba(88,48,20,0.45)]">
          <ul className="divide-y divide-border">
            {filtered.map((post) => (
              <li key={post.slug}>
                <PostCard post={post} />
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="mt-6 flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border bg-card/40 px-6 py-16 text-center">
          <Flame
            className="size-8 text-primary/50"
            strokeWidth={1.25}
            aria-hidden
          />
          <p className="font-serif text-2xl tracking-tight">
            Nada por aqui — ainda.
          </p>
          <p className="max-w-sm font-sans text-sm leading-relaxed text-muted-foreground">
            Tente outra palavra ou limpe a busca para ver todos os escritos.
          </p>
        </div>
      )}
    </div>
  );
}
