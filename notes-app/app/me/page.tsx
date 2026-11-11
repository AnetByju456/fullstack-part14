import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "../services/session";
import { generateToken } from "./actions";
import Link from "next/link";
import { getReadingListWithBlogs } from "../services/readingList";

async function MyPageContent() {
  const user = await getCurrentUser();

  if (!user) redirect("/login");

  const readingEntries = await getReadingListWithBlogs(user.id);

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-10">
      <div className="rounded-2xl border border-gray-700 bg-gray-900 p-8 shadow-xl">
        <h1 className="text-3xl font-bold text-orange-500">My Page</h1>

        <div className="mt-8 space-y-4">
          <div>
            <p className="text-sm text-gray-400">Name</p>
            <p className="text-lg font-semibold text-white">{user.name}</p>
          </div>

          <div>
            <p className="text-sm text-gray-400">Username</p>
            <p className="text-lg font-semibold text-white">{user.username}</p>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-700 pt-6">
          <h2 className="text-xl font-bold text-white">Personal API Token</h2>

          {user.token ? (
            <div className="mt-4 break-all rounded-lg border border-gray-700 bg-gray-800 p-4 font-mono text-sm text-orange-400">
              {user.token}
            </div>
          ) : (
            <p className="mt-4 text-gray-400">
              No API token has been generated yet.
            </p>
          )}

          <form action={generateToken} className="mt-6">
            <button
              type="submit"
              className="rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
            >
              Generate new token
            </button>
          </form>
        </div>

        <div className="mt-8 border-t border-gray-700 pt-6">
          <h2 className="text-xl font-bold text-white">My Reading List</h2>

          <p className="mt-2 text-sm text-gray-400">
            You have {readingEntries.length} saved blogs.
          </p>

          {readingEntries.length > 0 && (
            <div className="mt-4 space-y-3">
              {readingEntries.slice(0, 3).map((entry) => (
                <div key={entry.id} className="rounded-lg bg-gray-800 p-4">
                  <Link
                    href={`/blogs/${entry.blog.id}`}
                    className="font-semibold text-orange-400 hover:text-orange-300"
                  >
                    {entry.blog.title}
                  </Link>

                  <p className="mt-1 text-sm text-gray-400">
                    {entry.read ? "Read" : "Unread"}
                  </p>
                </div>
              ))}
            </div>
          )}

          <Link
            href="/me/reading-list"
            className="mt-5 inline-block rounded-lg bg-orange-500 px-5 py-3 font-semibold text-white transition hover:bg-orange-600"
          >
            View Reading List →
          </Link>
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
