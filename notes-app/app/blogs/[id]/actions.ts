"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { incrementBlogLikes } from "../../services/blogs";

export async function likeBlog(formData: FormData) {
  const idValue = formData.get("id");

  if (typeof idValue !== "string" || !/^\d+$/.test(idValue)) {
    throw new Error("Invalid blog ID.");
  }

  const id = Number(idValue);

  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new Error("Invalid blog ID.");
  }

  const blog = await incrementBlogLikes(id);

  if (!blog) {
    throw new Error("Blog not found.");
  }

  revalidatePath("/blogs");
  revalidatePath(`/blogs/${id}`);

  redirect(`/blogs/${id}`);
}
