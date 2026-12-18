"use server"

import bcrypt from "bcryptjs"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { setAsRead } from "@/app/services/readingList"
import { getCurrentUser } from "@/app/services/session"
import { addUser, getUserByUsername, saveToken } from "@/app/services/users"

export type RegisterFormState = {
  errors: {
    username?: string
    name?: string
    password?: string
    passwordConfirm?: string
  }
  values?: { username: string; name: string }
}

export const registerUser = async (
  prevState: RegisterFormState,
  formData: FormData,
): Promise<RegisterFormState> => {
  const username = String(formData.get("username") ?? "")
  const name = String(formData.get("name") ?? "")
  const password = String(formData.get("password") ?? "")
  const passwordConfirm = String(formData.get("passwordConfirm") ?? "")

  const errors: RegisterFormState["errors"] = {}
  if (username.length < 4) {
    errors.username = "Username must be at least 4 characters long"
  } else if (await getUserByUsername(username)) {
    errors.username = "Username is already taken"
  }
  if (!name) {
    errors.name = "Name is required"
  }
  if (password.length < 4) {
    errors.password = "Password must be at least 4 characters long"
  }
  if (password !== passwordConfirm) {
    errors.passwordConfirm = "Passwords do not match"
  }

  if (Object.keys(errors).length > 0) {
    return { errors, values: { username, name } }
  }

  const passwordHash = await bcrypt.hash(password, 10)
  await addUser(username, name, passwordHash)

  redirect("/login")
}

export const generateToken = async () => {
  const user = await getCurrentUser()
  if (!user) {
    redirect("/login")
  }

  await saveToken(user.id, crypto.randomUUID())
  revalidatePath("/me")
}

export const markAsRead = async (formData: FormData) => {
  const user = await getCurrentUser()
  if (!user) {
    redirect("/login")
  }

  await setAsRead(Number(formData.get("id")), user.id)
  revalidatePath("/me")
}
