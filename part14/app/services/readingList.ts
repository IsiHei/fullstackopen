import { and, eq } from "drizzle-orm"
import { db } from "@/db"
import { readingList } from "@/db/schema"

export const getReadingList = async (userId: number) => {
  return db.query.readingList.findMany({
    where: eq(readingList.userId, userId),
    with: { blog: true },
  })
}

export const isOnReadingList = async (userId: number, blogId: number) => {
  const reading = await db.query.readingList.findFirst({
    where: and(eq(readingList.userId, userId), eq(readingList.blogId, blogId)),
  })
  return reading !== undefined
}

export const addReading = async (userId: number, blogId: number) => {
  await db.insert(readingList).values({ userId, blogId })
}

// the user id is checked so that nobody can change the list of another user
export const setAsRead = async (id: number, userId: number) => {
  await db
    .update(readingList)
    .set({ read: true })
    .where(and(eq(readingList.id, id), eq(readingList.userId, userId)))
}
