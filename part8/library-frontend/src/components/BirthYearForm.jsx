import { useState } from 'react'
import { useMutation } from '@apollo/client/react'
import { ALL_AUTHORS, EDIT_AUTHOR } from '../queries'

const BirthYearForm = ({ authors }) => {
  const [born, setBorn] = useState('')
  const [error, setError] = useState(null)

  const [editAuthor] = useMutation(EDIT_AUTHOR, {
    refetchQueries: [ALL_AUTHORS],
    onCompleted: () => {
      setBorn('')
      setError(null)
    },
    onError: (error) => setError(error.message),
  })

  const submit = (event) => {
    event.preventDefault()
    const name = event.target.name.value
    editAuthor({ variables: { name, setBornTo: Number(born) } })
  }

  return (
    <div>
      <h3>Set birthyear</h3>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <form onSubmit={submit}>
        <div>
          <select name="name">
            {authors.map((a) => (
              <option key={a.id} value={a.name}>
                {a.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label>
            born
            <input
              type="number"
              value={born}
              onChange={({ target }) => setBorn(target.value)}
            />
          </label>
        </div>
        <button type="submit">update author</button>
      </form>
    </div>
  )
}

export default BirthYearForm
