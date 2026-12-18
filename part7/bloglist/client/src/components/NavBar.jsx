import { AppBar, Toolbar, Button } from '@mui/material'
import { Link, useNavigate } from 'react-router-dom'
import { useUser, useUserActions } from '../stores/userStore'

const NavBar = () => {
  const user = useUser()
  const { logout } = useUserActions()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <AppBar position="static">
      <Toolbar>
        <Button color="inherit" component={Link} to="/">
          blogs
        </Button>
        <Button color="inherit" component={Link} to="/users">
          users
        </Button>
        {user && (
          <Button color="inherit" component={Link} to="/create">
            new blog
          </Button>
        )}
        {user ? (
          <Button color="inherit" onClick={handleLogout}>
            logout
          </Button>
        ) : (
          <Button color="inherit" component={Link} to="/login">
            login
          </Button>
        )}
      </Toolbar>
    </AppBar>
  )
}

export default NavBar
