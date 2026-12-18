"use server"

import { revalidatePath } from "next/cache"
import { addBlog, addLike } from "@/app/services/blogs"
import { addReading, isOnReadingList } from "@/app/services/readingList"
import { getCurrentUser } from "@/app/services/session"

export type BlogFormState = {
  success?: boolean
  errors: { title?: string; author?: string; url?: string; form?: string }
  values?: { title: string; author: string; url: string }
}

export const createBlog = async (
  prevState: BlogFormState,
  formData: FormData,
): Promise<BlogFormState> => {
  const title = String(formData.get("title") ?? "")
  const author = String(formData.get("author") ?? "")
  const url = String(formData.get("url") ?? "")
  const values = { title, author, url }

  const user = await getCurrentUser()
  if (!user) {
    return { errors: { form: "You must be logged in to add a blog" }, values }
  }

  const errors: BlogFormState["errors"] = {}
  if (title.length < 5) {
    errors.title = "Title must be at least 5 characters long"
  }
  if (author.length < 5) {
    errors.author = "Author must be at least 5 characters long"
  }
  if (url.length < 5) {
    errors.url = "URL must be at least 5 characters long"
  }

  if (Object.keys(errors).length > 0) {
    return { errors, values }
  }

  const blog = await addBlog(title, author, url, user.id)
  // own blogs are always on the reading list
  await addReading(user.id, blog.id)

  revalidatePath("/blogs")
  return { success: true, errors: {} }
}

export const likeBlog = async (formData: FormData) => {
  const id = Number(formData.get("id"))
  await addLike(id)
  revalidatePath(`/blogs/${id}`)
  revalidatePath("/blogs")
}

export const addToReadingList = async (formData: FormData) => {
  const blogId = Number(formData.get("id"))
  const user = await getCurrentUser()

  if (user && !(await isOnReadingList(user.id, blogId))) {
    await addReading(user.id, blogId)
  }

  revalidatePath(`/blogs/${blogId}`)
  revalidatePath("/me")
}
