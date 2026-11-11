import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getBlogById } from "../../services/blogs";
import { likeBlog } from "./actions";

async function BlogDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const blogId = Number(id);

  if (!Number.isSafeInteger(blogId) || blogId <= 0) {
    notFound();
  }

  const blog = await getBlogById(blogId);

  if (!blog) {
    notFound();
  }

  return (
    <article className="rounded-2xl border border-gray-700 bg-gray-900 p-6 shadow-xl sm:p-10">
      <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-indigo-400">
        Blog article
      </p>

      <h1 className="mb-6 text-3xl font-bold leading-tight text-white sm:text-4xl">
        {blog.title}
      </h1>

      <div className="mb-8 border-b border-gray-700 pb-6">
        <p className="text-gray-400">
          Written by{" "}
          <span className="font-semibold text-gray-200">{blog.author}</span>
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-400">
          Read the original article
        </h2>

        <a
          href={blog.url}
          target="_blank"
          rel="noopener noreferrer"
          className="break-all text-indigo-400 transition hover:text-indigo-300 hover:underline"
        >
          {blog.url}
        </a>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-gray-800 p-5">
        <div>
          <p className="text-2xl font-bold text-white">♥ {blog.likes}</p>
          <p className="text-sm text-gray-400">People liked this blog</p>
        </div>

        <form action={likeBlog}>
          <input type="hidden" name="id" value={blog.id} />

          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-500 active:scale-95"
          >
            ♥ Like this blog
          </button>
        </form>
      </div>

      <div className="mt-8">
        <Link
          href="/blogs"
          className="text-sm font-medium text-indigo-400 hover:text-indigo-300"
        >
          ← Back to blogs
        </Link>
      </div>
    </article>
  );
}

export default function BlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-12">
      <Suspense fallback={<p className="text-gray-400">Loading blog...</p>}>
        <BlogDetails params={params} />
      </Suspense>
    </main>
  );
}
