import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getBlogById } from "../../services/blogs";
import { likeBlog } from "./actions";

async function BlogDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const blogId = Number(id);

  if (!Number.isSafeInteger(blogId) || blogId <= 0) {
    notFound();
  }

  const blog = await getBlogById(blogId);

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
