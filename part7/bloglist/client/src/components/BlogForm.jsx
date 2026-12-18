import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TextField, Button } from '@mui/material'
import { useBlogActions } from '../stores/blogStore'
import { useNotificationActions } from '../stores/notificationStore'
import { getErrorMessage } from '../utils'

const BlogForm = () => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const { createBlog } = useBlogActions()
  const { showNotification } = useNotificationActions()
  const navigate = useNavigate()

  const addBlog = async (event) => {
    event.preventDefault()

    try {
      await createBlog({ title, author, url })
      showNotification(`a new blog ${title} by ${author} added`, 'success')
      navigate('/')
    } catch (error) {
      showNotification(getErrorMessage(error), 'error')
    }
  }

  return (
    <div>
      <h2>create new</h2>
      <form onSubmit={addBlog}>
        <div>
          <TextField
            id="title"
            label="title"
            margin="dense"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </div>
        <div>
          <TextField
            id="author"
            label="author"
            margin="dense"
            value={author}
            onChange={(event) => setAuthor(event.target.value)}
          />
        </div>
        <div>
          <TextField
            id="url"
            label="url"
            margin="dense"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
          />
        </div>
        <Button type="submit" variant="contained">
          create
        </Button>
      </form>
    </div>
  )
}

export default BlogForm
