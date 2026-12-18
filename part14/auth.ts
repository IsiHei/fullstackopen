import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"
import { getUserByUsername } from "./app/services/users"

export const { handlers, auth } = NextAuth({
  // needed for npm start, without this the login only works in dev mode
  trustHost: true,
  providers: [
    Credentials({
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) {
          return null
        }

        const user = await getUserByUsername(String(credentials.username))
        if (!user) {
          return null
        }

        const passwordCorrect = await bcrypt.compare(
          String(credentials.password),
          user.passwordHash,
        )
        if (!passwordCorrect) {
          return null
        }

        // next-auth has no username field so it is saved to the email field
        return { id: String(user.id), name: user.name, email: user.username }
      },
    }),
  ],
  pages: { signIn: "/login" },
  session: { strategy: "jwt" },
})
