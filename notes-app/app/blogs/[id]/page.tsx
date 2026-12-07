import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getBlogById } from "../../services/blogs";
import { getCurrentUser } from "../../services/session";
import { isBlogInReadingList } from "../../services/readingList";
import { likeBlog, addToReadingList } from "./actions";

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

  const user = await getCurrentUser();

  const alreadySaved = user
    ? await isBlogInReadingList(user.id, blog.id)
    : false;

  const isOwnBlog = user?.id === blog.userId;

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-10">
      <article
        data-testid="blog-detail"
        className="rounded-2xl border border-gray-700 bg-gray-900 p-6 shadow-xlsm:p-10"
      >
        <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-blue-400">
          Blog article
        </p>

        <h1
          data-testid="blog-title"
          className="mb-6 text-3xl font-bold leading-tight text-orange-500 sm:text-4xl"
        >
          {blog.title}
        </h1>

        <div className="mb-8 border-b border-gray-700 pb-6">
          <p className="text-gray-400">
            Written by{" "}
            <span
              data-testid="blog-author"
              className="font-semibold text-gray-200"
            >
              {blog.author}
            </span>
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
            className="break-all text-blue-400 transition hover:text-blue-300 hover:underline"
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
              className="rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
            >
              ♥ Like this blog
            </button>
          </form>
        </div>

        {user && !isOwnBlog && (
          <div className="mt-6">
            {alreadySaved ? (
              <p className="rounded-lg border border-green-700 bg-green-900/20 p-4 text-green-400">
                ✓ This blog is already in your reading list.
              </p>
            ) : (
              <form action={addToReadingList}>
                <input type="hidden" name="id" value={blog.id} />
                <button
                  data-testid="add-to-reading-list-button"
                  type="submit"
                  className="w-full rounded-lg border border-orange-500 px-6 py-3 font-semibold text-orange-400 transition hover:bg-orange-500 hover:text-white"
                >
                  + Add to reading list
                </button>
              </form>
            )}
          </div>
        )}

        <div className="mt-8">
          <Link
            href="/blogs"
            className="text-sm font-medium text-blue-400 hover:text-blue-300"
          >
            ← Back to blogs
          </Link>
        </div>
      </article>
    </main>
  );
}

export default function BlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<p className="p-8 text-gray-400">Loading blog...</p>}>
      <BlogDetails params={params} />
    </Suspense>
  );
}
