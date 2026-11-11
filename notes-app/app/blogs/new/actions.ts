"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createBlog as saveBlog } from "../../services/blogs";
import { getCurrentUser } from "../../services/session";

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
    const parsedUrl = new URL(url.trim());

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      throw new Error("Invalid protocol");
    }
  } catch {
    throw new Error("Please enter a valid HTTP or HTTPS URL.");
  }

  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  await saveBlog({
    title: title.trim(),
    author: author.trim(),
    url: url.trim(),
    userId: user.id,
  });

  revalidatePath("/blogs");
  revalidatePath("/users");
  revalidatePath(`/users/${user.username}`);

  redirect("/blogs");
}
