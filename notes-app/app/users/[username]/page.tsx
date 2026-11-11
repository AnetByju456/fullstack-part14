import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getUserWithBlogs } from "../../services/users";

async function UserDetails({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const user = await getUserWithBlogs(username);

  if (!user) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-gray-700 bg-gray-900 p-8 shadow-lg">
        <div className="flex flex-wrap items-center gap-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 text-3xl font-bold text-white">
            {user.name.charAt(0).toUpperCase()}
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-orange-400">
              Community member
            </p>
            <h1 className="mt-1 text-3xl font-bold text-white">{user.name}</h1>
            <p className="mt-1 text-gray-400">@{user.username}</p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-5 text-2xl font-bold text-white">
          Blogs by {user.name}
        </h2>

        {user.blogs.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-600 bg-gray-900 p-8 text-center">
            <p className="text-gray-300">This user has no blogs yet.</p>
          </div>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {user.blogs.map((blog) => (
              <li
                key={blog.id}
                className="rounded-xl border border-gray-700 bg-gray-900 p-5 transition hover:border-orange-500"
              >
                <Link
                  href={`/blogs/${blog.id}`}
                  className="text-lg font-semibold text-blue-400 hover:text-blue-300 hover:underline"
                >
                  {blog.title}
                </Link>

                <p className="mt-3 text-sm text-gray-400">
                  ♥ {blog.likes} Likes
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <Link
        href="/users"
        className="inline-block text-sm font-medium text-blue-400 hover:text-blue-300 hover:underline"
      >
        ← Back to users
      </Link>
    </div>
  );
}

export default function UserPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-10">
      <Suspense fallback={<p className="text-gray-400">Loading user...</p>}>
        <UserDetails params={params} />
      </Suspense>
    </main>
  );
}
