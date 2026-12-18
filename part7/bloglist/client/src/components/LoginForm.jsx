import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TextField, Button } from '@mui/material'
import { useUserActions } from '../stores/userStore'
import { useNotificationActions } from '../stores/notificationStore'
import { getErrorMessage } from '../utils'

const LoginForm = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const { login } = useUserActions()
  const { showNotification } = useNotificationActions()
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      const user = await login(username, password)
      showNotification(`${user.name} logged in`, 'success')
      navigate('/')
    } catch (error) {
      showNotification(getErrorMessage(error), 'error')
    }
  }

  return (
    <div>
      <h2>Log in to application</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <TextField
            id="username"
            label="username"
            margin="dense"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </div>
        <div>
          <TextField
            id="password"
            label="password"
            type="password"
            margin="dense"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        <Button type="submit" variant="contained">
          login
        </Button>
      </form>
    </div>
  )
}

export default LoginForm
