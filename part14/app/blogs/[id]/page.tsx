import Link from "next/link"
import { notFound } from "next/navigation"
import { addToReadingList, likeBlog } from "@/app/actions/blogs"
import { buttonStyle } from "@/app/components/buttonStyle"
import { getBlogById } from "@/app/services/blogs"
import { isOnReadingList } from "@/app/services/readingList"
import { getCurrentUser } from "@/app/services/session"

type Props = {
  params: Promise<{ id: string }>
}

const BlogPage = async ({ params }: Props) => {
  const { id } = await params

  if (isNaN(Number(id))) {
    notFound()
  }

  const blog = await getBlogById(Number(id))

  if (!blog) {
    notFound()
  }

  const user = await getCurrentUser()
  const canBeAdded =
    user && blog.userId !== user.id && !(await isOnReadingList(user.id, blog.id))

  return (
    <div data-testid="blog-detail" className="rounded border border-gray-300 p-4">
      <h1 data-testid="blog-title" className="text-2xl font-bold">
        {blog.title}
      </h1>
      <p data-testid="blog-author" className="text-gray-600">
        {blog.author}
      </p>
      <p>
        <a href={blog.url} className="text-blue-600 hover:underline">
          {blog.url}
        </a>
      </p>
      <p>
        added by{" "}
        <Link href={`/users/${blog.user.username}`} className="hover:underline">
          {blog.user.name}
        </Link>
      </p>
      <p className="my-2">{blog.likes} likes</p>

      <div className="flex gap-2">
        <form action={likeBlog}>
          <input type="hidden" name="id" value={blog.id} />
          <button type="submit" className={buttonStyle}>
            like
          </button>
        </form>
        {canBeAdded && (
          <form action={addToReadingList}>
            <input type="hidden" name="id" value={blog.id} />
            <button
              type="submit"
              data-testid="add-to-reading-list-button"
              className={buttonStyle}
            >
              add to reading list
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

export default BlogPage
