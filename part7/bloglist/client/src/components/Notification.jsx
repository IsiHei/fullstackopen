import { Alert } from '@mui/material'
import {
  useNotificationMessage,
  useNotificationType,
} from '../stores/notificationStore'

const Notification = () => {
  const message = useNotificationMessage()
  const type = useNotificationType()

  if (!message) {
    return null
  }

  return (
    <Alert severity={type} style={{ marginTop: 10 }}>
      {message}
    </Alert>
  )
}

export default Notification
