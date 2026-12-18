import Link from "next/link"
import { redirect } from "next/navigation"
import { generateToken, markAsRead } from "@/app/actions/users"
import { buttonStyle } from "@/app/components/buttonStyle"
import { getReadingList } from "@/app/services/readingList"
import { getCurrentUser } from "@/app/services/session"

const headingStyle = "mt-6 mb-2 text-xl font-semibold"

const MePage = async () => {
  const user = await getCurrentUser()

  if (!user) {
    redirect("/login")
  }

  const readings = await getReadingList(user.id)
  const unread = readings.filter((reading) => !reading.read)
  const read = readings.filter((reading) => reading.read)

  return (
    <div>
      <div data-testid="user-profile">
        <h1 data-testid="user-name" className="text-2xl font-bold">
          {user.name}
        </h1>
        <p data-testid="user-username">{user.username}</p>
      </div>

      <div data-testid="api-token-section">
        <h2 className={headingStyle}>API token</h2>
        {user.token ? (
          <p data-testid="token-display" className="mb-2">
            <code data-testid="api-token" className="bg-gray-100 p-1">
              {user.token}
            </code>
          </p>
        ) : (
          <p data-testid="no-token-message" className="mb-2">
            No token has been generated yet
          </p>
        )}
        <form action={generateToken}>
          <button
            type="submit"
            data-testid="generate-token-button"
            className={buttonStyle}
          >
            generate new token
          </button>
        </form>
      </div>

      <div data-testid="reading-list-section">
        <h2 className={headingStyle}>Reading list</h2>
        {readings.length === 0 ? (
          <p data-testid="empty-reading-list">Your reading list is empty</p>
        ) : (
          <>
            <div data-testid="unread-section">
              <h3 className="font-semibold">Unread</h3>
              {unread.length === 0 && (
                <p data-testid="no-unread-blogs">No unread blogs</p>
              )}
              <ul>
                {unread.map((reading) => (
                  <li key={reading.id} className="mb-2 flex items-center gap-2">
                    <Link
                      href={`/blogs/${reading.blogId}`}
                      className="text-blue-600 hover:underline"
                    >
                      {reading.blog.title}
                    </Link>
                    <form action={markAsRead}>
                      <input type="hidden" name="id" value={reading.id} />
                      <button
                        type="submit"
                        data-testid={`mark-read-${reading.id}`}
                        className={buttonStyle}
                      >
                        mark as read
                      </button>
                    </form>
                  </li>
                ))}
              </ul>
            </div>
            <div data-testid="read-section" className="mt-4">
              <h3 className="font-semibold">Read</h3>
              <ul>
                {read.map((reading) => (
                  <li key={reading.id}>
                    <Link
                      href={`/blogs/${reading.blogId}`}
                      className="text-blue-600 hover:underline"
                    >
                      {reading.blog.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default MePage
