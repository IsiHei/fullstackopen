import { useState } from 'react'
import { TextField, Button } from '@mui/material'
import { useBlogActions } from '../stores/blogStore'
import { useNotificationActions } from '../stores/notificationStore'
import { getErrorMessage } from '../utils'

const Comments = ({ blog }) => {
  const [comment, setComment] = useState('')
  const { commentBlog } = useBlogActions()
  const { showNotification } = useNotificationActions()

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      await commentBlog(blog.id, comment)
      setComment('')
    } catch (error) {
      showNotification(getErrorMessage(error), 'error')
    }
  }

  return (
    <div>
      <h3>comments</h3>
      <form onSubmit={handleSubmit}>
        <TextField
          id="comment"
          label="comment"
          size="small"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        />
        <Button type="submit">add comment</Button>
      </form>
      <ul>
        {blog.comments.map((text, index) => (
          <li key={index}>{text}</li>
        ))}
      </ul>
    </div>
  )
}

export default Comments
