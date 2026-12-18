import { eq } from "drizzle-orm"
import { db } from "@/db"
import { users } from "@/db/schema"

export const getUsers = async () => {
  return db.query.users.findMany({
    columns: { id: true, username: true, name: true },
  })
}

export const getUserByUsername = async (username: string) => {
  return db.query.users.findFirst({ where: eq(users.username, username) })
}

export const getUserByToken = async (token: string) => {
  return db.query.users.findFirst({ where: eq(users.token, token) })
}

export const getUserWithBlogs = async (username: string) => {
  return db.query.users.findFirst({
    where: eq(users.username, username),
    columns: { name: true, username: true },
    with: { blogs: true },
  })
}

export const addUser = async (
  username: string,
  name: string,
  passwordHash: string,
) => {
  const added = await db
    .insert(users)
    .values({ username, name, passwordHash })
    .returning({ id: users.id, username: users.username, name: users.name })
  return added[0]
}

export const saveToken = async (userId: number, token: string) => {
  await db.update(users).set({ token }).where(eq(users.id, userId))
}
