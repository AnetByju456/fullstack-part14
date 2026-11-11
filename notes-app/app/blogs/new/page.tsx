"use client";

import Link from "next/link";
import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createBlog } from "./actions";
import { useNotification } from "../../components/NotificationContext";

export default function NewBlog() {
  const [state, formAction] = useActionState(createBlog, {
    errors: {},
  });

  const router = useRouter();
  const { showNotification } = useNotification();

  useEffect(() => {
    if (state.success) {
      showNotification("Blog created successfully!", "success");
      router.push("/blogs");
    }
  }, [state.success, showNotification, router]);

  return (
    <main>
      <h1>Create a new blog</h1>

      <form action={formAction} noValidate>
        <div>
          <label htmlFor="title">Title:</label>
          <input
            id="title"
            name="title"
            type="text"
            defaultValue={state.values?.title ?? ""}
          />
          {state.errors.title && (
            <p className="text-red-600">{state.errors.title}</p>
          )}
        </div>

        <div>
          <label htmlFor="author">Author:</label>
          <input
            id="author"
            name="author"
            type="text"
            defaultValue={state.values?.author ?? ""}
          />
          {state.errors.author && (
            <p className="text-red-600">{state.errors.author}</p>
          )}
        </div>

        <div>
          <label htmlFor="url">URL:</label>
          <input
            id="url"
            name="url"
            type="url"
            defaultValue={state.values?.url ?? ""}
          />
          {state.errors.url && (
            <p className="text-red-600">{state.errors.url}</p>
          )}
        </div>

        <button type="submit">Create blog</button>
      </form>

      <p>
        <Link href="/blogs">Back to blogs</Link>
      </p>
    </main>
  );
}
