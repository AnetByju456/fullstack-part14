"use server";

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

type Blog = {
  id: number;
  title: string;
  author: string;
  url: string;
  likes: number;
};

export async function createBlog(formData: FormData) {
  const title = formData.get("title");
  const author = formData.get("author");
  const url = formData.get("url");

  if (
    typeof title !== "string" ||
    typeof author !== "string" ||
    typeof url !== "string" ||
    !title.trim() ||
    !author.trim() ||
    !url.trim()
  ) {
    throw new Error("Title, author, and URL are required.");
  }

  try {
    new URL(url.trim());
  } catch {
    throw new Error("Please enter a valid URL.");
  }

  const filePath = path.join(process.cwd(), "data", "blogs.json");
  const fileContents = await readFile(filePath, "utf8");
  const blogs = JSON.parse(fileContents.replace(/^\uFEFF/, "")) as Blog[];

  const nextId =
    blogs.length > 0 ? Math.max(...blogs.map((blog) => blog.id)) + 1 : 1;

  blogs.push({
    id: nextId,
    title: title.trim(),
    author: author.trim(),
    url: url.trim(),
    likes: 0,
  });

  await writeFile(filePath, JSON.stringify(blogs, null, 2), "utf8");

  revalidatePath("/blogs");
  redirect("/blogs");
}
