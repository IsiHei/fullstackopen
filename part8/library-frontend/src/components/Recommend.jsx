import { useQuery } from '@apollo/client/react'
import BookTable from './BookTable'
import { ALL_BOOKS, ME } from '../queries'

const Recommend = () => {
  const meResult = useQuery(ME)
  const favoriteGenre = meResult.data?.me?.favoriteGenre

  const booksResult = useQuery(ALL_BOOKS, {
    variables: { genre: favoriteGenre },
    skip: !favoriteGenre,
    fetchPolicy: 'cache-and-network',
  })

  if (!booksResult.data) {
    return <div>loading...</div>
  }

  return (
    <div>
      <h2>recommendations</h2>
      <p>
        books in your favorite genre <b>{favoriteGenre}</b>
      </p>
      <BookTable books={booksResult.data.allBooks} />
    </div>
  )
}

export default Recommend
