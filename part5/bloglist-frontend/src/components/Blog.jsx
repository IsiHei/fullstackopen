import { Card, CardContent, CardActions, Typography, Button } from '@mui/material'

const Blog = ({ blog, user, onLike, onDelete }) => {
  if (!blog) {
    return null
  }

  const isCreator = user && blog.user && blog.user.username === user.username

  return (
    <Card variant="outlined" style={{ marginTop: 20 }}>
      <CardContent>
        <Typography variant="h5">{blog.title}</Typography>
        <Typography color="textSecondary">{blog.author}</Typography>
        <div><a href={blog.url}>{blog.url}</a></div>
        <div>likes {blog.likes}</div>
        {blog.user && <div>added by {blog.user.name}</div>}
      </CardContent>
      <CardActions>
        {user && <Button variant="contained" onClick={() => onLike(blog)}>like</Button>}
        {isCreator && <Button color="error" onClick={() => onDelete(blog)}>delete</Button>}
      </CardActions>
    </Card>
  )
}

export default Blog
