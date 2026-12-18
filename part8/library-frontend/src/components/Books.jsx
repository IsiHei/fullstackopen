import { useState } from 'react'
import { useQuery } from '@apollo/client/react'
import BookTable from './BookTable'
import { ALL_BOOKS } from '../queries'

const Books = () => {
  const [genre, setGenre] = useState(null)

  // all books are needed for the genre buttons
  const allBooksResult = useQuery(ALL_BOOKS, { fetchPolicy: 'cache-and-network' })

  // cache-and-network asks the server again every time the genre changes
  const result = useQuery(ALL_BOOKS, {
    variables: genre ? { genre } : {},
    fetchPolicy: 'cache-and-network',
  })

  if (!allBooksResult.data && allBooksResult.loading) {
    return <div>loading...</div>
  }

  if (!allBooksResult.data) {
    return <div>could not load the books</div>
  }

  const books = result.data ? result.data.allBooks : []

  const genres = []
  allBooksResult.data.allBooks.forEach((book) => {
    book.genres.forEach((g) => {
      if (!genres.includes(g)) {
        genres.push(g)
      }
    })
  })

  return (
    <div>
      <h2>books</h2>
      {genre && (
        <p>
          in genre <b>{genre}</b>
        </p>
      )}
      <BookTable books={books} />
      <div>
        {genres.map((g) => (
          <button key={g} onClick={() => setGenre(g)}>
            {g}
          </button>
        ))}
        <button onClick={() => setGenre(null)}>all genres</button>
      </div>
    </div>
  )
}

export default Books
