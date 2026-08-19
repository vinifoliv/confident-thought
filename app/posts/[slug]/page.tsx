import { getPostBySlug } from "@/libs/posts";
import { formatDate } from "@/utils/date";
import { notFound } from "next/navigation";

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  return (
    <div className="flex flex-col flex-1 items-center font-serif">
      <article className="w-full max-w-[65ch] flex flex-col gap-3">
        <header className="flex flex-col">
          <h2 className="font-bold text-xl leading-tight tracking-tight">
            {post.title}
          </h2>
          <time className="italic tracking-tight">{formatDate(post.date)}</time>
        </header>
        <div
          className="font-serif text-foreground text-justify text-lg leading-relaxed"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </article>
    </div>
  );
}
