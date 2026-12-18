import { useState } from 'react'
import { useApolloClient, useSubscription } from '@apollo/client/react'
import Authors from './components/Authors'
import Books from './components/Books'
import LoginForm from './components/LoginForm'
import NewBook from './components/NewBook'
import Recommend from './components/Recommend'
import { ALL_AUTHORS, ALL_BOOKS, BOOK_ADDED } from './queries'

const App = () => {
  const [page, setPage] = useState('authors')
  const [token, setToken] = useState(localStorage.getItem('library-user-token'))
  const client = useApolloClient()

  useSubscription(BOOK_ADDED, {
    onData: ({ data }) => {
      const book = data.data.bookAdded
      client.refetchQueries({ include: [ALL_BOOKS, ALL_AUTHORS] })
      window.alert(`New book added: ${book.title} by ${book.author.name}`)
    },
  })

  const handleLogin = (newToken) => {
    localStorage.setItem('library-user-token', newToken)
    setToken(newToken)
    setPage('authors')
  }

  const handleLogout = () => {
    localStorage.removeItem('library-user-token')
    setToken(null)
    setPage('authors')
    client.resetStore()
  }

  return (
    <div>
      <div>
        <button onClick={() => setPage('authors')}>authors</button>
        <button onClick={() => setPage('books')}>books</button>
        {token ? (
          <>
            <button onClick={() => setPage('add')}>add book</button>
            <button onClick={() => setPage('recommend')}>recommend</button>
            <button onClick={handleLogout}>logout</button>
          </>
        ) : (
          <button onClick={() => setPage('login')}>login</button>
        )}
      </div>

      {page === 'authors' && <Authors loggedIn={token !== null} />}
      {page === 'books' && <Books />}
      {page === 'add' && <NewBook />}
      {page === 'recommend' && <Recommend />}
      {page === 'login' && <LoginForm onLogin={handleLogin} />}
    </div>
  )
}

export default App
