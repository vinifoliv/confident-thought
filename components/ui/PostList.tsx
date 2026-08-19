"use client";

import { useState } from "react";
import { PostHeader } from "@/interfaces/post";
import { PostCard } from "@/components/ui/PostCard";
import { SearchInput } from "./SearchInput";

interface PostListProps {
  posts: PostHeader[];
}

export function PostList({ posts }: PostListProps) {
  const [search, setSearch] = useState("");

  const filtered = search
    ? posts.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
    : posts;

  return (
    <div className="min-w-[65ch] flex flex-col gap-5">
      <SearchInput value={search} onChange={setSearch} />

      {filtered.length ? (
        filtered.map((post) => <PostCard key={post.slug} post={post} />)
      ) : (
        <p className="mt-10 text-lg text-center">Nenhum post encontrado.</p>
      )}
    </div>
  );
}
