import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Container } from '@mui/material'
import Blog from './components/Blog'
import BlogList from './components/BlogList'
import BlogForm from './components/BlogForm'
import ErrorBoundary from './components/ErrorBoundary'
import LoginForm from './components/LoginForm'
import NavBar from './components/NavBar'
import NotFound from './components/NotFound'
import Notification from './components/Notification'
import Users from './components/Users'
import { useBlogs, useBlogActions } from './stores/blogStore'
import { useUser, useUserActions } from './stores/userStore'
import { useNotificationActions } from './stores/notificationStore'
import { getErrorMessage } from './utils'

const App = () => {
  const blogs = useBlogs()
  const user = useUser()
  const { initialize: initializeBlogs } = useBlogActions()
  const { initialize: initializeUser } = useUserActions()
  const { showNotification } = useNotificationActions()

  useEffect(() => {
    initializeUser()
    initializeBlogs().catch((error) => {
      showNotification(getErrorMessage(error), 'error')
    })
  }, [initializeUser, initializeBlogs, showNotification])

  return (
    <Container>
      <NavBar />
      <Notification />
      <ErrorBoundary>
        {blogs === null ? (
          <div>loading...</div>
        ) : (
          <Routes>
            <Route path="/" element={<BlogList />} />
            <Route path="/login" element={<LoginForm />} />
            <Route
              path="/create"
              element={user ? <BlogForm /> : <LoginForm />}
            />
            <Route path="/blogs/:id" element={<Blog />} />
            <Route path="/users/*" element={<Users />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        )}
      </ErrorBoundary>
    </Container>
  )
}

export default App
