
import { and, asc, eq } from "drizzle-orm";
import { db } from "../../db";
import { readingList } from "../../db/schema";

export async function getReadingListForUser(userId: number) {
  return db
    .select({
      id: readingList.id,
      read: readingList.read,
      blogId: readingList.blogId,
      title: readingList.blogId,
    })
    .from(readingList)
    .where(eq(readingList.userId, userId))
    .orderBy(asc(readingList.id));
}

export async function getReadingListWithBlogs(userId: number) {
  return db.query.readingList.findMany({
    where: eq(readingList.userId, userId),
    with: {
      blog: true,
    },
    orderBy: [asc(readingList.id)],
  });
}

export async function isBlogInReadingList(
  userId: number,
  blogId: number
) {
  const entry = await db.query.readingList.findFirst({
    where: and(
      eq(readingList.userId, userId),
      eq(readingList.blogId, blogId)
    ),
  });

  return Boolean(entry);
}

export async function addBlogToReadingList(
  userId: number,
  blogId: number
) {
  const exists = await isBlogInReadingList(userId, blogId);

  if (!exists) {
    await db.insert(readingList).values({
      userId,
      blogId,
    });
  }
}

export async function updateReadingStatus(
  userId: number,
  entryId: number,
  read: boolean
) {
  return db
    .update(readingList)
    .set({ read })
    .where(
      and(
        eq(readingList.id, entryId),
        eq(readingList.userId, userId)
      )
    );
}

export async function deleteReadingListEntry(
  userId: number,
  entryId: number
) {
  return db
    .delete(readingList)
    .where(
      and(
        eq(readingList.id, entryId),
        eq(readingList.userId, userId)
      )
    );
}
