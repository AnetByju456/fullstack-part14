import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "../services/session";
import { getReadingListWithBlogs } from "../services/readingList";
import { generateToken } from "./actions";
import { connection } from "next/server";
import {
  markAsRead,
  markAsUnread,
  removeFromReadingList,
} from "./reading-list/actions";

async function MyPageContent() {
  await connection();

  const user = await getCurrentUser();

  if (!user) redirect("/login");

  const readingEntries = await getReadingListWithBlogs(user.id);

  const unreadBlogs = readingEntries.filter((entry) => !entry.read);
  const readBlogs = readingEntries.filter((entry) => entry.read);

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-10">
      <div
        data-testid="user-profile"
        className="rounded-2xl border border-gray-700 bg-gray-900 p-8 shadow-xl"
      >
        <h1 className="text-3xl font-bold text-orange-500">My Page</h1>

        <div className="mt-8 space-y-4">
          <div>
            <p className="text-sm text-gray-400">Name</p>
            <p
              data-testid="user-name"
              className="text-lg font-semibold text-white"
            >
              {user.name}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-400">Username</p>
            <p
              data-testid="user-username"
              className="text-lg font-semibold text-white"
            >
              {user.username}
            </p>
          </div>
        </div>

        {/* Personal API Token */}
        <div
          data-testid="api-token-section"
          className="mt-8 border-t border-gray-700 pt-6"
        >
          <h2 className="text-xl font-bold text-white">Personal API Token</h2>

          {user.token ? (
            <div
              data-testid="token-display"
              className="mt-4 break-all rounded-lg border border-gray-700 bg-gray-800 p-4 font-mono text-sm text-orange-400"
            >
              <code data-testid="api-token">{user.token}</code>
            </div>
          ) : (
            <p data-testid="no-token-message" className="mt-4 text-gray-400">
              No API token has been generated yet.
            </p>
          )}

          <form action={generateToken} className="mt-6">
            <button
              data-testid="generate-token-button"
              type="submit"
              className="rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
            >
              Generate new token
            </button>
          </form>
        </div>

        {/* Reading List */}
        <div
          data-testid="reading-list-section"
          className="mt-8 border-t border-gray-700 pt-6"
        >
          <h2 className="text-2xl font-bold text-orange-500">
            My Reading List
          </h2>
          {readingEntries.length === 0 && (
            <p
              data-testid="empty-reading-list"
              className="mt-4 rounded-lg bg-gray-800 p-4 text-gray-400"
            >
              Your reading list is empty.
            </p>
          )}
          <p className="mt-2 text-sm text-gray-400">
            {readingEntries.length} saved blogs
          </p>

          {/* Unread Blogs */}
          <section data-testid="unread-section" className="mt-8">
            <h3 className="mb-4 text-xl font-bold text-yellow-400">
              Unread Blogs ({unreadBlogs.length})
            </h3>

            {unreadBlogs.length === 0 ? (
              <p
                data-testid="no-unread-blogs"
                className="rounded-lg bg-gray-800 p-4 text-gray-400"
              >
                You have no unread blogs.
              </p>
            ) : (
              <div className="space-y-4">
                {unreadBlogs.map((entry) => (
                  <article
                    key={entry.id}
                    className="rounded-xl border border-gray-700 bg-gray-800 p-5"
                  >
                    <Link
                      href={`/blogs/${entry.blog.id}`}
                      className="text-lg font-semibold text-orange-400 hover:text-orange-300"
                    >
                      {entry.blog.title}
                    </Link>

                    <p className="mt-2 text-sm text-gray-400">
                      Written by {entry.blog.author}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-3">
                      <form action={markAsRead}>
                        <input type="hidden" name="id" value={entry.id} />
                        <button
                          type="submit"
                          data-testid={`mark-read-${entry.id}`}
                          className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-700"
                        >
                          Mark as read
                        </button>
                      </form>

                      <form action={removeFromReadingList}>
                        <input type="hidden" name="id" value={entry.id} />
                        <button
                          type="submit"
                          className="rounded-lg border border-red-500 px-4 py-2 text-sm text-red-400 transition hover:bg-red-500/10"
                        >
                          Remove
                        </button>
                      </form>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* Read Blogs */}
          <section className="mt-8">
            <h3 className="mb-4 text-xl font-bold text-green-400">
              Read Blogs ({readBlogs.length})
            </h3>

            {readBlogs.length === 0 ? (
              <p className="rounded-lg bg-gray-800 p-4 text-gray-400">
                You have no read blogs yet.
              </p>
            ) : (
              <div className="space-y-4">
                {readBlogs.map((entry) => (
                  <article
                    key={entry.id}
                    className="rounded-xl border border-gray-700 bg-gray-800 p-5"
                  >
                    <Link
                      href={`/blogs/${entry.blog.id}`}
                      className="text-lg font-semibold text-orange-400 hover:text-orange-300"
                    >
                      {entry.blog.title}
                    </Link>

                    <p className="mt-2 text-sm text-gray-400">
                      Written by {entry.blog.author}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-3">
                      <form action={markAsUnread}>
                        <input type="hidden" name="id" value={entry.id} />
                        <button
                          type="submit"
                          className="rounded-lg border border-blue-500 px-4 py-2 text-sm text-blue-400 transition hover:bg-blue-500/10"
                        >
                          Mark as unread
                        </button>
                      </form>

                      <form action={removeFromReadingList}>
                        <input type="hidden" name="id" value={entry.id} />
                        <button
                          type="submit"
                          className="rounded-lg border border-red-500 px-4 py-2 text-sm text-red-400 transition hover:bg-red-500/10"
                        >
                          Remove
                        </button>
                      </form>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <div className="mt-6">
            <Link
              href="/blogs"
              className="text-sm font-medium text-blue-400 hover:text-blue-300"
            >
              Explore more blogs →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function MyPage() {
  return (
    <Suspense
      fallback={<p className="p-8 text-gray-400">Loading your page...</p>}
    >
      <MyPageContent />
    </Suspense>
  );
}
