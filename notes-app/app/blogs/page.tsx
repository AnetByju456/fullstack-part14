import { readFile } from "node:fs/promises";
import path from "node:path";
import Link from "next/link";
import { Suspense } from "react";
import SearchForm from "./SearchForm";
type Blog = {
  id: number;
  title: string;
  author: string;
  url: string;
  likes: number;
};

async function BlogList({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const { filter } = await searchParams;
  const searchTerm = (filter ?? "").trim().toLowerCase();

  const filePath = path.join(process.cwd(), "data", "blogs.json");
  const fileContents = await readFile(filePath, "utf8");

  const allBlogs = JSON.parse(fileContents.replace(/^\uFEFF/, "")) as Blog[];

  const blogs = allBlogs
    .filter((blog) => blog.title.toLowerCase().includes(searchTerm))
    .sort((a, b) => b.likes - a.likes);

  return (
    <>
      <SearchForm filter={filter ?? ""} />

      {blogs.length === 0 ? (
        <p>No blogs found.</p>
      ) : (
        <ul>
          {blogs.map((blog) => (
            <li key={blog.id}>
              <h2>
                <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
              </h2>
              <p>Author: {blog.author}</p>
              <p>
                URL: <a href={blog.url}>{blog.url}</a>
              </p>
              <p>Likes: {blog.likes}</p>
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
    <main>
      <h1>Blogs</h1>

      <p>
        <Link href="/blogs/new">Create a new blog</Link>
      </p>

      <Suspense fallback={<p>Loading blogs...</p>}>
        <BlogList searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
