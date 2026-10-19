import { readFile } from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { likeBlog } from "./actions";
type Blog = {
  id: number;
  title: string;
  author: string;
  url: string;
  likes: number;
};

async function getBlog(id: number): Promise<Blog | undefined> {
  const filePath = path.join(process.cwd(), "data", "blogs.json");
  const fileContents = await readFile(filePath, "utf8");

  const blogs = JSON.parse(fileContents.replace(/^\uFEFF/, "")) as Blog[];

  return blogs.find((blog) => blog.id === id);
}

async function BlogDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const blogId = Number(id);

  if (!Number.isInteger(blogId) || blogId <= 0) {
    notFound();
  }

  const blog = await getBlog(blogId);

  if (!blog) {
    notFound();
  }

  return (
    <>
      <h1>{blog.title}</h1>
      <p>Author: {blog.author}</p>
      <p>
        URL: <a href={blog.url}>{blog.url}</a>
      </p>
      <p>Likes: {blog.likes}</p>
      <form action={likeBlog}>
        <input type="hidden" name="id" value={blog.id} />
        <button type="submit" className="cursor-pointer">
          Like
        </button>
      </form>
    </>
  );
}

export default function BlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main>
      <Suspense fallback={<p>Loading blog...</p>}>
        <BlogDetails params={params} />
      </Suspense>
    </main>
  );
}
