
"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function NavBar() {
  const { data: session } = useSession();

  const linkStyle =
    "rounded-md px-3 py-2 text-sm font-medium text-gray-300 transition hover:bg-gray-700 hover:text-white";

  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-700 bg-gray-900 px-6 py-4 shadow-lg">
      <Link
        href="/"
        className="text-xl font-bold tracking-wide text-white"
      >
        BlogSpace
      </Link>

      <div className="flex flex-wrap items-center gap-2">
        <Link href="/" className={linkStyle}>
          Home
        </Link>

        <Link href="/blogs" className={linkStyle}>
          Blogs
        </Link>

        <Link href="/users" className={linkStyle}>
          Users
        </Link>

        {session ? (
          <>
            <Link
              href="/blogs/new"
              className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
            >
              + Create blog
            </Link>

            <span className="px-2 text-sm text-gray-300">
              {session.user?.name}
            </span>

            <button
              onClick={() => signOut()}
              className="rounded-md border border-gray-600 px-3 py-2 text-sm text-gray-300 transition hover:border-red-500 hover:bg-red-500/10 hover:text-red-400"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login" className={linkStyle}>
              Login
            </Link>

            <Link
              href="/register"
              className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
