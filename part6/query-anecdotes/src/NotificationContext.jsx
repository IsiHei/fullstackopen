import { createContext, useState, useRef } from 'react'

const NotificationContext = createContext()

export const NotificationContextProvider = (props) => {
  const [message, setMessage] = useState('')
  const timeout = useRef(null)

  const notify = (text) => {
    clearTimeout(timeout.current)
    setMessage(text)
    timeout.current = setTimeout(() => {
      setMessage('')
    }, 5000)
  }

  return (
    <NotificationContext.Provider value={{ message, notify }}>
      {props.children}
    </NotificationContext.Provider>
  )
}

export default NotificationContext
