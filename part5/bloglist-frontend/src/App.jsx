import { useState, useEffect } from 'react'
import { Routes, Route, Navigate, useNavigate, useMatch } from 'react-router-dom'
import { Container } from '@mui/material'
import Blog from './components/Blog'
import BlogList from './components/BlogList'
import BlogForm from './components/BlogForm'
import LoginForm from './components/LoginForm'
import NavBar from './components/NavBar'
import Notification from './components/Notification'
import blogService from './services/blogs'
import loginService from './services/login'

// the user stays logged in after a page reload because of this
const getSavedUser = () => {
  const savedUser = window.localStorage.getItem('loggedBlogappUser')

  if (!savedUser) {
    return null
  }

  const user = JSON.parse(savedUser)
  blogService.setToken(user.token)
  return user
}

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(getSavedUser)
  const [message, setMessage] = useState(null)
  const [messageType, setMessageType] = useState('success')

  const navigate = useNavigate()
  const match = useMatch('/blogs/:id')
  const blog = match ? blogs.find(b => b.id === match.params.id) : null

  useEffect(() => {
    const getBlogs = async () => {
      const allBlogs = await blogService.getAll()
      setBlogs(allBlogs)
    }
    getBlogs()
  }, [])

  const showMessage = (text, type) => {
    setMessage(text)
    setMessageType(type)
    setTimeout(() => {
      setMessage(null)
    }, 5000)
  }

  const showError = (error) => {
    const text = error.response?.data?.error || 'something went wrong'
    showMessage(text, 'error')
  }

  const handleLogin = async (username, password) => {
    try {
      const loggedUser = await loginService.login({ username, password })

      window.localStorage.setItem('loggedBlogappUser', JSON.stringify(loggedUser))
      blogService.setToken(loggedUser.token)
      setUser(loggedUser)
      showMessage(`${loggedUser.name} logged in`, 'success')
      navigate('/')
    } catch (error) {
      showError(error)
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogappUser')
    blogService.setToken(null)
    setUser(null)
    navigate('/')
  }

  const createBlog = async (newBlog) => {
    try {
      const returnedBlog = await blogService.create(newBlog)
      setBlogs(blogs.concat(returnedBlog))
      showMessage(`a new blog ${returnedBlog.title} by ${returnedBlog.author} added`, 'success')
      navigate('/')
    } catch (error) {
      showError(error)
    }
  }

  const likeBlog = async (blogToLike) => {
    try {
      const changedBlog = {
        ...blogToLike,
        likes: blogToLike.likes + 1,
        user: blogToLike.user?.id
      }
      const returnedBlog = await blogService.update(blogToLike.id, changedBlog)
      setBlogs(blogs.map(b => b.id === returnedBlog.id ? returnedBlog : b))
    } catch (error) {
      showError(error)
    }
  }

  const deleteBlog = async (blogToDelete) => {
    if (!window.confirm(`Remove blog ${blogToDelete.title} by ${blogToDelete.author}?`)) {
      return
    }

    try {
      await blogService.remove(blogToDelete.id)
      setBlogs(blogs.filter(b => b.id !== blogToDelete.id))
      showMessage(`${blogToDelete.title} was removed`, 'success')
      navigate('/')
    } catch (error) {
      showError(error)
    }
  }

  return (
    <Container>
      <NavBar user={user} onLogout={handleLogout} />
      <Notification message={message} type={messageType} />

      <Routes>
        <Route path="/" element={<BlogList blogs={blogs} />} />
        <Route path="/login" element={<LoginForm onLogin={handleLogin} />} />
        <Route
          path="/create"
          element={user ? <BlogForm createBlog={createBlog} /> : <Navigate replace to="/login" />}
        />
        <Route
          path="/blogs/:id"
          element={<Blog blog={blog} user={user} onLike={likeBlog} onDelete={deleteBlog} />}
        />
      </Routes>
    </Container>
  )
}

export default App
