import Link from "next/link"
import { notFound } from "next/navigation"
import { getUserWithBlogs } from "@/app/services/users"

type Props = {
  params: Promise<{ username: string }>
}

const UserPage = async ({ params }: Props) => {
  const { username } = await params
  const user = await getUserWithBlogs(decodeURIComponent(username))

  if (!user) {
    notFound()
  }

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">{user.name}</h1>
      <h2 className="mb-2 text-xl">Added blogs</h2>
      <ul className="list-disc pl-6">
        {user.blogs.map((blog) => (
          <li key={blog.id}>
            <Link
              href={`/blogs/${blog.id}`}
              className="text-blue-600 hover:underline"
            >
              {blog.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default UserPage
