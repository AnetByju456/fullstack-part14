import { asc, desc, eq, ilike, sql } from "drizzle-orm";
import { db } from "../../db";
import { blogs, users } from "../../db/schema";

export async function getBlogs(filter = "") {
  const searchTerm = filter.trim();

  if (searchTerm) {
    return db
      .select()
      .from(blogs)
      .where(ilike(blogs.title, `%${searchTerm}%`))
      .orderBy(desc(blogs.likes), asc(blogs.id));
  }

  return db.select().from(blogs).orderBy(desc(blogs.likes), asc(blogs.id));
}

export async function getBlogById(id: number) {
  const result = await db.select().from(blogs).where(eq(blogs.id, id)).limit(1);

  return result[0];
}


export async function createBlog(data: {
  title: string;
  author: string;
  url: string;
}) {
  // Temporarily assign the blog to a random user
  const user = await db.query.users.findFirst({
    orderBy: sql`RANDOM()`,
  });

  if (!user) {
    throw new Error("Cannot create a blog because no users exist.");
  }

  const result = await db
    .insert(blogs)
    .values({
      title: data.title,
      author: data.author,
      url: data.url,
      likes: 0,
      userId: user.id,
    })
    .returning();

  return result[0];
}


export async function incrementBlogLikes(id: number) {
  const result = await db
    .update(blogs)
    .set({ likes: sql`${blogs.likes} + 1` })
    .where(eq(blogs.id, id))
    .returning();

  return result[0];
}
