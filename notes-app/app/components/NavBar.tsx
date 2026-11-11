"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function NavBar() {
  const { data: session } = useSession();

  const linkStyle =
    "rounded-md px-3 py-2 text-sm font-medium text-blue-400 transition hover:bg-gray-700 hover:text-blue-300";

  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-700 bg-gray-900 px-6 py-4 shadow-lg">
      <Link href="/" className="text-xl font-bold tracking-wide text-white">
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
            <Link href="/blogs/new" className={linkStyle}>
              Create blog
            </Link>

            <Link href="/me" className={linkStyle}>
              Me
            </Link>

            

            <button
              onClick={() => signOut()}
              className="rounded-md bg-blue-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-400"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              href="/login"
              className="rounded-md bg-blue-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-900"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="rounded-md bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
