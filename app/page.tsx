import { PostList } from "@/components/ui/PostList";
import { getPosts } from "@/libs/posts";

export default function Home() {
  const posts = getPosts();

  return (
    <div className="flex flex-col items-center">
      <h1 className="mt-[30dvh] font-serif text-4xl text-center italic">
        Welcome to a humble hearth
      </h1>

      <div className="mt-[30dvh]">
        <PostList posts={posts} />
      </div>
    </div>
  );
}
