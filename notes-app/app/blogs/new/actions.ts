"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createBlog as saveBlog } from "../../services/blogs";
import { getCurrentUser } from "../../services/session";
import { addBlogToReadingList } from "../../services/readingList";

type BlogFormState = {
  errors: {
    title?: string;
    author?: string;
    url?: string;
  };
  values?: {
    title: string;
    author: string;
    url: string;
  };
  success?: boolean;
};

export async function createBlog(
  _prevState: BlogFormState,
  formData: FormData,
): Promise<BlogFormState> {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const titleValue = formData.get("title");
  const authorValue = formData.get("author");
  const urlValue = formData.get("url");

  const title = typeof titleValue === "string" ? titleValue : "";
  const author = typeof authorValue === "string" ? authorValue : "";
  const url = typeof urlValue === "string" ? urlValue : "";

  const errors: BlogFormState["errors"] = {};

  if (!title.trim()) {
    errors.title = "Title is required.";
  } else if (title.trim().length < 5) {
    errors.title = "Title must be at least 5 characters long.";
  }

  if (!author.trim()) {
    errors.author = "Author is required.";
  } else if (author.trim().length < 5) {
    errors.author = "Author must be at least 5 characters long.";
  }

  if (!url.trim()) {
    errors.url = "URL is required.";
  } else if (url.trim().length < 5) {
    errors.url = "URL must be at least 5 characters long.";
  } else {
    try {
      const parsedUrl = new URL(url.trim());

      if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        errors.url = "Please enter a valid HTTP or HTTPS URL.";
      }
    } catch {
      errors.url = "Please enter a valid HTTP or HTTPS URL.";
    }
  }

  if (Object.keys(errors).length > 0) {
    return {
      errors,
      values: { title, author, url },
    };
  }

  const blog = await saveBlog({
    title: title.trim(),
    author: author.trim(),
    url: url.trim(),
    userId: user.id,
  });

  await addBlogToReadingList(user.id, blog.id);

  revalidatePath("/blogs");
  revalidatePath("/users");
  revalidatePath(`/users/${user.username}`);
  revalidatePath("/me");
  revalidatePath("/me/reading-list");

  return {
    errors: {},
    success: true,
  };
}
