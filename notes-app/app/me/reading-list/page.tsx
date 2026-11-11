
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getCurrentUser } from "../../services/session";
import { getReadingListWithBlogs } from "../../services/readingList";
import {
  markAsRead,
  markAsUnread,
  removeFromReadingList,
} from "./actions";

async function ReadingListContent() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const entries = await getReadingListWithBlogs(user.id);

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-10">
      <h1 className="mb-2 text-3xl font-bold text-orange-500">
        My Reading List
      </h1>

      <p className="mb-8 text-gray-400">
        Blogs you have saved to read later.
      </p>

      {entries.length === 0 ? (
        <div className="rounded-xl border border-gray-700 bg-gray-900 p-8 text-center">
          <p className="text-gray-400">
            Your reading list is empty.
          </p>
          <Link
            href="/blogs"
            className="mt-4 inline-block text-blue-400 hover:text-blue-300"
          >
            Explore blogs →
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {entries.map((entry) => (
            <article
              key={entry.id}
              className="rounded-xl border border-gray-700 bg-gray-900 p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <Link
                    href={`/blogs/${entry.blog.id}`}
                    className="text-xl font-bold text-orange-400 hover:text-orange-300"
                  >
                    {entry.blog.title}
                  </Link>

                  <p className="mt-2 text-sm text-gray-400">
                    Written by {entry.blog.author}
                  </p>

                  <p
                    className={`mt-3 text-sm font-semibold ${
                      entry.read ? "text-green-400" : "text-yellow-400"
                    }`}
                  >
                    {entry.read ? "✓ Read" : "● Unread"}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                {entry.read ? (
                  <form action={markAsUnread}>
                    <input
                      type="hidden"
                      name="id"
                      value={entry.id}
                    />
                    <button
                      type="submit"
                      className="rounded-lg border border-blue-500 px-4 py-2 text-sm text-blue-400 hover:bg-blue-500/10"
                    >
                      Mark as unread
                    </button>
                  </form>
                ) : (
                  <form action={markAsRead}>
                    <input
                      type="hidden"
                      name="id"
                      value={entry.id}
                    />
                    <button
                      type="submit"
                      className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
                    >
                      Mark as read
                    </button>
                  </form>
                )}

                <form action={removeFromReadingList}>
                  <input
                    type="hidden"
                    name="id"
                    value={entry.id}
                  />
                  <button
                    type="submit"
                    className="rounded-lg border border-red-500 px-4 py-2 text-sm text-red-400 hover:bg-red-500/10"
                  >
                    Remove
                  </button>
                </form>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="mt-8">
        <Link
          href="/me"
          className="text-sm text-blue-400 hover:text-blue-300"
        >
          ← Back to My Page
        </Link>
      </div>
    </main>
  );
}

export default function ReadingListPage() {
  return (
    <Suspense
      fallback={
        <p className="p-8 text-gray-400">Loading reading list...</p>
      }
    >
      <ReadingListContent />
    </Suspense>
  );
}
