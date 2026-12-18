import Link from "next/link"
import { getUsers } from "@/app/services/users"

// the users have to be read from the database every time, not only in the build
export const dynamic = "force-dynamic"

const UsersPage = async () => {
  const users = await getUsers()

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Users</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id} className="mb-2">
            <Link
              href={`/users/${user.username}`}
              className="text-blue-600 hover:underline"
            >
              {user.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default UsersPage
