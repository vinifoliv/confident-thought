import Link from "next/link";
import { PostHeader } from "@/interfaces/post";
import { formatDate } from "@/utils/date";

interface PostCardProps {
  post: PostHeader;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <div className="max-w-[65ch] flex flex-col px-10 py-5 rounded bg-muted">
      <h2 className="font-bold font-sans text-xl">
        <Link href={`/posts/${post.slug}`}>{post.title}</Link>
      </h2>
      <time className="font-sans text-sm text-muted-foreground">
        {formatDate(post.date)}
      </time>
      <p className="font-serif">{post.description}</p>
    </div>
  );
}
