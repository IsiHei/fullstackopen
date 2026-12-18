import { useParams, useNavigate } from 'react-router-dom'
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
} from '@mui/material'
import Comments from './Comments'
import NotFound from './NotFound'
import { useBlogs, useBlogActions } from '../stores/blogStore'
import { useUser } from '../stores/userStore'
import { useNotificationActions } from '../stores/notificationStore'
import { getErrorMessage } from '../utils'

const Blog = () => {
  const { id } = useParams()
  const blogs = useBlogs()
  const user = useUser()
  const { likeBlog, deleteBlog } = useBlogActions()
  const { showNotification } = useNotificationActions()
  const navigate = useNavigate()

  const blog = blogs.find((b) => b.id === id)

  if (!blog) {
    return <NotFound />
  }

  const handleLike = async () => {
    try {
      await likeBlog(blog)
    } catch (error) {
      showNotification(getErrorMessage(error), 'error')
    }
  }

  const handleDelete = async () => {
    if (!window.confirm(`Remove blog ${blog.title} by ${blog.author}?`)) {
      return
    }

    try {
      await deleteBlog(blog.id)
      showNotification(`${blog.title} was removed`, 'success')
      navigate('/')
    } catch (error) {
      showNotification(getErrorMessage(error), 'error')
    }
  }

  const isCreator = user && blog.user.username === user.username

  return (
    <div>
      <Card variant="outlined" style={{ marginTop: 20 }}>
        <CardContent>
          <Typography variant="h5">{blog.title}</Typography>
          <Typography color="textSecondary">{blog.author}</Typography>
          <div>
            <a href={blog.url}>{blog.url}</a>
          </div>
          <div>likes {blog.likes}</div>
          <div>added by {blog.user.name}</div>
        </CardContent>
        <CardActions>
          {user && (
            <Button variant="contained" onClick={handleLike}>
              like
            </Button>
          )}
          {isCreator && (
            <Button color="error" onClick={handleDelete}>
              delete
            </Button>
          )}
        </CardActions>
      </Card>
      <Comments blog={blog} />
    </div>
  )
}

export default Blog
