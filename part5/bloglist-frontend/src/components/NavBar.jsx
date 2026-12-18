import { AppBar, Toolbar, Button } from '@mui/material'
import { Link } from 'react-router-dom'

const NavBar = ({ user, onLogout }) => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Button color="inherit" component={Link} to="/">blogs</Button>
        {user && <Button color="inherit" component={Link} to="/create">new blog</Button>}
        {user
          ? <Button color="inherit" onClick={onLogout}>logout</Button>
          : <Button color="inherit" component={Link} to="/login">login</Button>
        }
      </Toolbar>
    </AppBar>
  )
}

export default NavBar
