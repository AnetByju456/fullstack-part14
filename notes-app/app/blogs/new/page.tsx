"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { createBlog } from "./actions";
import { useNotification } from "../../components/NotificationContext";

export default function NewBlog() {
  const [state, formAction] = useActionState(createBlog, {
    errors: {},
  });

  const router = useRouter();
  const { showNotification } = useNotification();
  const hasRedirected = useRef(false);

  useEffect(() => {
    if (state.success && !hasRedirected.current) {
      hasRedirected.current = true;
      showNotification("Blog created successfully!", "success");
      router.push("/blogs");
    }
  }, [state.success, showNotification, router]);

  const inputStyle =
    "mt-2 w-full rounded-lg border border-gray-600 bg-gray-800 px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/30";

  return (
    <main className="mx-auto min-h-screen max-w-2xl px-6 py-12">
      <div className="rounded-2xl border border-gray-700 bg-gray-900 p-6 shadow-xl sm:p-10">
        <h1 className="text-3xl font-bold text-white">Create a new blog</h1>

        <p className="mb-8 mt-2 text-gray-400">
          Share an interesting article with the community.
        </p>

        <form action={formAction} noValidate className="space-y-6">
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-semibold text-gray-200"
            >
              Title
            </label>

            <input
              id="title"
              name="title"
              type="text"
              placeholder="Enter blog title"
              className={inputStyle}
              defaultValue={state.values?.title ?? ""}
            />

            {state.errors.title && (
              <p className="mt-2 text-sm text-red-400">{state.errors.title}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="author"
              className="block text-sm font-semibold text-gray-200"
            >
              Author
            </label>

            <input
              id="author"
              name="author"
              type="text"
              placeholder="Enter author name"
              className={inputStyle}
              defaultValue={state.values?.author ?? ""}
            />

            {state.errors.author && (
              <p className="mt-2 text-sm text-red-400">{state.errors.author}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="url"
              className="block text-sm font-semibold text-gray-200"
            >
              URL
            </label>

            <input
              id="url"
              name="url"
              type="url"
              placeholder="https://example.com"
              className={inputStyle}
              defaultValue={state.values?.url ?? ""}
            />

            {state.errors.url && (
              <p className="mt-2 text-sm text-red-400">{state.errors.url}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="submit"
              data-testid="create-blog-button"
              className="rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-orange-600 active:scale-95"
            >
              Create
            </button>

            <Link
              href="/blogs"
              className="text-sm font-medium text-gray-400 transition hover:text-white"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
