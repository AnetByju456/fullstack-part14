"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createBlog as saveBlog } from "../../services/blogs";
import { getCurrentUser } from "../../services/session";

export async function createBlog(
  _prevState: { error: string },
  formData: FormData,
) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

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
    return { error: "Title, author, and URL are required." };
  }

  if (
    title.trim().length < 5 ||
    author.trim().length < 5 ||
    url.trim().length < 5
  ) {
    return {
      error: "Title, author, and URL must each be at least 5 characters long.",
    };
  }

  try {
    const parsedUrl = new URL(url.trim());

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      return { error: "Please enter a valid HTTP or HTTPS URL." };
    }
  } catch {
    return { error: "Please enter a valid HTTP or HTTPS URL." };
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
