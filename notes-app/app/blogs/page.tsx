import Link from "next/link";
import { Suspense } from "react";
import SearchForm from "./SearchForm";
import { getBlogs } from "../services/blogs";

async function BlogList({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const { filter } = await searchParams;
  const blogs = await getBlogs(filter ?? "");

  return (
    <>
      <div className="mb-8">
        <SearchForm filter={filter ?? ""} />
      </div>

      {blogs.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-600 bg-gray-900 p-10 text-center">
          <p className="text-lg font-medium text-gray-300">No blogs found.</p>
          <p className="mt-2 text-sm text-gray-500">
            Try another search or create a new blog.
          </p>
        </div>
      ) : (
        <ul
          data-testid="blogs-list"
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {blogs.map((blog) => (
            <li
              key={blog.id}
              className="rounded-xl border border-gray-700 bg-gray-900 p-5 shadow-md transition duration-200 hover:-translate-y-1 hover:border-blue-500 hover:shadow-xl"
            >
              <h2 className="mb-3 text-xl font-bold text-white">
                <Link
                  href={`/blogs/${blog.id}`}
                  className="transition text-orange-400 hover:text-blue-300"
                >
                  {blog.title}
                </Link>
              </h2>

              <p className="mb-3 text-sm text-gray-400">
                By{" "}
                <span className="font-medium text-gray-200">{blog.author}</span>
              </p>

              <p className="mb-4 break-all text-sm text-blue-400">
                <a
                  href={blog.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {blog.url}
                </a>
              </p>

              <div className="flex items-center justify-between border-t border-gray-700 pt-4">
                <span className="text-sm text-gray-400">
                  ♥ {blog.likes} likes
                </span>

                <Link
                  href={`/blogs/${blog.id}`}
                  className="text-sm font-semibold text-blue-400 hover:text-blue-300"
                >
                  Read more →
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function Blogs({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Explore Blogs
          </h1>
          <p className="mt-2 text-gray-400">
            Discover interesting stories and ideas.
          </p>
        </div>

        <Link
          href="/blogs/new"
          className="rounded-lg bg-orange-500 px-5 py-3 font-semibold text-white shadow-md transition hover:bg-orange-600"
        >
          + Create a new blog
        </Link>
      </div>

      <Suspense fallback={<p className="text-gray-400">Loading blogs...</p>}>
        <BlogList searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
