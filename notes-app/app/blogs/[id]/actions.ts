"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { incrementBlogLikes } from "../../services/blogs";
import { getCurrentUser } from "../../services/session";
import {
  addBlogToReadingList,
  isBlogInReadingList,
} from "../../services/readingList";
import { getBlogById } from "../../services/blogs";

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


export async function addToReadingList(formData: FormData) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const idValue = formData.get("id");

  if (typeof idValue !== "string" || !/^\d+$/.test(idValue)) {
    throw new Error("Invalid blog ID.");
  }

  const id = Number(idValue);

  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new Error("Invalid blog ID.");
  }

  const blog = await getBlogById(id);

  if (!blog) {
    throw new Error("Blog not found.");
  }

  if (blog.userId === user.id) {
    throw new Error("You cannot add your own blog.");
  }

  await addBlogToReadingList(user.id, id);

  revalidatePath("/me");
  revalidatePath("/me/reading-list");
  revalidatePath(`/blogs/${id}`);

  redirect(`/blogs/${id}`);
}
