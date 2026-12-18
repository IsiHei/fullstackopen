import { desc, eq, ilike, sql } from "drizzle-orm"
import { db } from "@/db"
import { blogs } from "@/db/schema"

export const getBlogs = async (filter: string) => {
  return db.query.blogs.findMany({
    where: filter ? ilike(blogs.title, `%${filter}%`) : undefined,
    orderBy: desc(blogs.likes),
  })
}

export const getBlogById = async (id: number) => {
  return db.query.blogs.findFirst({
    where: eq(blogs.id, id),
    with: { user: { columns: { name: true, username: true } } },
  })
}

export const addBlog = async (
  title: string,
  author: string,
  url: string,
  userId: number,
) => {
  const added = await db
    .insert(blogs)
    .values({ title, author, url, userId })
    .returning()
  return added[0]
}

export const addLike = async (id: number) => {
  await db
    .update(blogs)
    .set({ likes: sql`${blogs.likes} + 1` })
    .where(eq(blogs.id, id))
}
