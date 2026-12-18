import bcrypt from "bcryptjs"
import { NextResponse } from "next/server"
import { addUser } from "@/app/services/users"

export const POST = async (request: Request) => {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "This endpoint is not available in production" },
      { status: 403 },
    )
  }

  const { username, name, password } = await request.json()
  const passwordHash = await bcrypt.hash(password, 10)
  const user = await addUser(username, name, passwordHash)

  return NextResponse.json(user, { status: 201 })
}
