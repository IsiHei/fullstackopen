import { useQuery } from '@apollo/client/react'
import BirthYearForm from './BirthYearForm'
import { ALL_AUTHORS } from '../queries'

const Authors = ({ loggedIn }) => {
  const result = useQuery(ALL_AUTHORS)

  if (result.loading) {
    return <div>loading...</div>
  }

  if (!result.data) {
    return <div>could not load the authors</div>
  }

  const authors = result.data.allAuthors

  return (
    <div>
      <h2>authors</h2>
      <table>
        <tbody>
          <tr>
            <th></th>
            <th>born</th>
            <th>books</th>
          </tr>
          {authors.map((a) => (
            <tr key={a.id}>
              <td>{a.name}</td>
              <td>{a.born}</td>
              <td>{a.bookCount}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {loggedIn && <BirthYearForm authors={authors} />}
    </div>
  )
}

export default Authors
