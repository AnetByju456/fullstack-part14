import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-[80vh] max-w-5xl flex-col items-center justify-center px-6 py-16 text-center">
      <p className="mb-4 rounded-full border border-orange-500/40 bg-orange-500/10 px-4 py-2 text-sm font-semibold text-orange-400">
        Welcome to BlogSpace
      </p>

      <h1 className="max-w-3xl text-4xl font-bold leading-tight text-white sm:text-6xl">
        Discover stories.
        <span className="text-orange-500"> Share ideas.</span>
      </h1>

      <p className="mt-6 max-w-xl text-lg leading-8 text-gray-400">
        Explore interesting blogs, discover new authors, and share your
        favourite articles with the community.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/blogs"
          className="rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
        >
          Explore blogs
        </Link>

        <Link
          href="/users"
          className="rounded-lg border border-gray-600 px-6 py-3 font-semibold text-blue-400 transition hover:border-blue-500 hover:bg-blue-500/10"
        >
          Meet our authors
        </Link>
      </div>
    </main>
  );
}
