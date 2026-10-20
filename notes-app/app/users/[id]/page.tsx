import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getUserWithBlogs } from "../../services/users";

async function UserDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const userId = Number(id);

  if (!Number.isSafeInteger(userId) || userId <= 0) {
    notFound();
  }

  const user = await getUserWithBlogs(userId);

  if (!user) {
    notFound();
  }

  return (
    <>
      <h2>{user.name}</h2>
      <p>Username: {user.username}</p>

      <h3>Blogs</h3>

      {user.blogs.length === 0 ? (
        <p>This user has no blogs yet.</p>
      ) : (
        <ul>
          {user.blogs.map((blog) => (
            <li key={blog.id}>
              <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
              {blog.likes > 0 && <span> - Likes: {blog.likes}</span>}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function UserPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main>
      <Suspense fallback={<p>Loading user...</p>}>
        <UserDetails params={params} />
      </Suspense>
    </main>
  );
}
