import { Post } from "@/interfaces/post";
import path from "path";
import fs from "fs";
import matter from "gray-matter";
import { marked } from "marked";

const postsDirectory = path.join(process.cwd(), "posts");

function getReadingTime(content: string) {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function getPosts(): Omit<Post, "content">[] {
  const files = fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".md"));

  const posts = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const fullPath = path.join(postsDirectory, file);
    const raw = fs.readFileSync(fullPath, "utf-8");
    const { data, content } = matter(raw);

    return {
      slug,
      title: data.title,
      date: data.date,
      description: data.description,
      readingTime: getReadingTime(content),
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    const fullPath = path.join(postsDirectory, `${slug}.md`);
    const { data, content } = matter(fs.readFileSync(fullPath, "utf-8"));

    // O título já é exibido no cabeçalho da página; evita duplicá-lo no corpo.
    const body = content.replace(/^\s*#\s+.+(?:\r?\n)+/, "");
    const html = await marked(body);

    return {
      slug,
      title: data.title,
      date: data.date,
      description: data.description,
      readingTime: getReadingTime(body),
      content: html,
    };
  } catch {
    return null;
  }
}
