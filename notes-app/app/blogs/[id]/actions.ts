"use server";

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

type Blog = {
  id: number;
  title: string;
  author: string;
  url: string;
  likes: number;
};

export async function likeBlog(formData: FormData) {
  const idValue = formData.get("id");

  if (typeof idValue !== "string" || !/^\d+$/.test(idValue)) {
    throw new Error("Invalid blog ID.");
  }

  const id = Number(idValue);

  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new Error("Invalid blog ID.");
  }

  const filePath = path.join(process.cwd(), "data", "blogs.json");
  const fileContents = await readFile(filePath, "utf8");

  const blogs = JSON.parse(fileContents.replace(/^\uFEFF/, "")) as Blog[];

  const blog = blogs.find((item) => item.id === id);

  if (!blog) {
    throw new Error("Blog not found.");
  }

  blog.likes += 1;

  await writeFile(filePath, JSON.stringify(blogs, null, 2), "utf8");

  revalidatePath("/blogs");
  revalidatePath(`/blogs/${id}`);

  redirect(`/blogs/${id}`);
}
