import { auth } from "@/auth"
import { getUserByUsername } from "./users"

// returns the logged in user from the database
export const getCurrentUser = async () => {
  const session = await auth()
  const username = session?.user?.email

  if (!username) {
    return undefined
  }
  return getUserByUsername(username)
}
