"use client";

import Link from "next/link";
import { useActionState } from "react";
import { createBlog } from "./actions";

export default function NewBlog() {
  const [state, formAction] = useActionState(createBlog, {
    error: "",
  });

  return (
    <main>
      <h1>Create a new blog</h1>

      <form action={formAction}>
        <div>
          <label htmlFor="title">Title:</label>
          <input id="title" name="title" type="text" required minLength={5} />
        </div>

        <div>
          <label htmlFor="author">Author:</label>
          <input id="author" name="author" type="text" required minLength={5} />
        </div>

        <div>
          <label htmlFor="url">URL:</label>
          <input id="url" name="url" type="url" required minLength={5} />
        </div>

        <button type="submit">Create blog</button>

        {state.error && (
          <p style={{ color: "red" }} role="alert">
            {state.error}
          </p>
        )}
      </form>

      <p>
        <Link href="/blogs">Back to blogs</Link>
      </p>
    </main>
  );
}
