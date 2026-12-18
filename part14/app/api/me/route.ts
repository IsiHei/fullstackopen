import { NextResponse } from "next/server"
import { getUserByToken } from "@/app/services/users"

export const GET = async (request: Request) => {
  const authorization = request.headers.get("authorization")

  if (!authorization || !authorization.startsWith("Bearer ")) {
    return NextResponse.json({ error: "token missing" }, { status: 401 })
  }

  const user = await getUserByToken(authorization.replace("Bearer ", ""))

  if (!user) {
    return NextResponse.json({ error: "token invalid" }, { status: 401 })
  }

  return NextResponse.json({
    id: user.id,
    username: user.username,
    name: user.name,
  })
}
