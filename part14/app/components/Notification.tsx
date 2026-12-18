"use client"

import { useNotification } from "./NotificationContext"

const Notification = () => {
  const { message } = useNotification()

  if (!message) {
    return null
  }

  return (
    <div
      data-testid="notification"
      className="mb-4 rounded border border-green-400 bg-green-100 p-3 text-green-800"
    >
      {message}
    </div>
  )
}

export default Notification
