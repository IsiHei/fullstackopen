import Link from "next/link"
import { buttonStyle } from "@/app/components/buttonStyle"
import { getBlogs } from "@/app/services/blogs"

type Props = {
  searchParams: Promise<{ filter?: string }>
}

const BlogsPage = async ({ searchParams }: Props) => {
  const { filter = "" } = await searchParams
  const blogs = await getBlogs(filter)

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Blogs</h1>

      <form className="mb-4 flex gap-2">
        <input
          name="filter"
          defaultValue={filter}
          placeholder="search by title"
          data-testid="filter-input"
          className="rounded border border-gray-300 p-2"
        />
        <button type="submit" data-testid="search-button" className={buttonStyle}>
          Search
        </button>
      </form>

      <ul data-testid="blogs-list">
        {blogs.map((blog) => (
          <li key={blog.id} className="mb-2 rounded border border-gray-300 p-3">
            <Link
              href={`/blogs/${blog.id}`}
              className="font-semibold text-blue-600 hover:underline"
            >
              {blog.title}
            </Link>
            <div className="text-gray-600">
              {blog.author}, {blog.likes} likes
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default BlogsPage
