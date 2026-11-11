import Link from "next/link";
import { Suspense } from "react";
import { getUsers } from "../services/users";

async function UsersList() {
  const users = await getUsers();

  return (
    <>
      {users.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-600 bg-gray-900 p-10 text-center">
          <p className="text-gray-300">No users found.</p>
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {users.map((user) => (
            <li
              key={user.id}
              className="rounded-xl border border-gray-700 bg-gray-900 p-5 shadow-md transition hover:-translate-y-1 hover:border-orange-500"
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-xl font-bold text-white">
                {user.name.charAt(0).toUpperCase()}
              </div>

              <h2 className="text-lg font-semibold text-white">{user.name}</h2>

              <Link
                href={`/users/${user.username}`}
                className="mt-2 inline-block text-sm font-medium text-blue-400 hover:text-blue-300 hover:underline"
              >
                View profile →
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function Users() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Community Members</h1>
        <p className="mt-2 text-gray-400">
          Discover the people sharing blogs on BlogSpace.
        </p>
      </div>

      <Suspense fallback={<p className="text-gray-400">Loading users...</p>}>
        <UsersList />
      </Suspense>
    </main>
  );
}
