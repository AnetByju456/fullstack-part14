import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getUserWithBlogs } from "../../services/users";

async function UserDetails({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const user = await getUserWithBlogs(username);

  if (!user) {
    notFound();
  }

  return (
    <>
      <h2>{user.name}</h2>

      <h3>Blogs</h3>

      {user.blogs.length === 0 ? (
        <p>This user has no blogs yet.</p>
      ) : (
        <ul>
          {user.blogs.map((blog) => (
            <li key={blog.id}>
              <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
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
  params: Promise<{ username: string }>;
}) {
  return (
    <main>
      <Suspense fallback={<p>Loading user...</p>}>
        <UserDetails params={params} />
      </Suspense>
    </main>
  );
}
