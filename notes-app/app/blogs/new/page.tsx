"use client";

import Link from "next/link";
import { useActionState } from "react";
import { createBlog } from "./actions";

export default function NewBlog() {
  const [state, formAction] = useActionState(createBlog, {
    errors: {},
  });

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
            <p style={{ color: "red" }}>{state.errors.title}</p>
          )}
        </div>

        <div>
          <label htmlFor="author">Author:</label>
          <input
            id="author"
            name="author"
            type="text"
            required
            minLength={5}
            defaultValue={state.values?.author ?? ""}
          />
          {state.errors.author && (
            <p style={{ color: "red" }}>{state.errors.author}</p>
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
            <p style={{ color: "red" }}>{state.errors.url}</p>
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
