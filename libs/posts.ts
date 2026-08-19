import { Post } from "@/interfaces/post";
import path from "path";
import fs from "fs";
import matter from "gray-matter";
import { marked } from "marked";

const postsDirectory = path.join(process.cwd(), "posts");

export function getPosts(): Omit<Post, "content">[] {
  const files = fs.readdirSync(postsDirectory);

  const posts = files.map((file) => {
    const slug = file.replace(".md", "");
    const fullPath = path.join(postsDirectory, file);
    const { data } = matter(fs.readFileSync(fullPath, "utf-8"));

    return {
      slug,
      title: data.title,
      date: data.date,
      description: data.description,
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    const fullPath = path.join(postsDirectory, `${slug}.md`);
    const { data, content } = matter(fs.readFileSync(fullPath, "utf-8"));
    const html = await marked(content);

    return {
      slug,
      title: data.title,
      date: data.date,
      description: data.description,
      content: html,
    };
  } catch (error: unknown) {
    return null;
  }
}
