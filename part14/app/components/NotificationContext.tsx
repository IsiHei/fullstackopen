"use client"

import { createContext, useCallback, useContext, useRef, useState } from "react"

type NotificationContextType = {
  message: string
  showNotification: (message: string) => void
}

const NotificationContext = createContext<NotificationContextType>({
  message: "",
  showNotification: () => {},
})

export const NotificationProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const [message, setMessage] = useState("")
  const timeout = useRef<ReturnType<typeof setTimeout>>(undefined)

  const showNotification = useCallback((text: string) => {
    clearTimeout(timeout.current)
    setMessage(text)
    timeout.current = setTimeout(() => setMessage(""), 5000)
  }, [])

  return (
    <NotificationContext.Provider value={{ message, showNotification }}>
      {children}
    </NotificationContext.Provider>
  )
}

export const useNotification = () => useContext(NotificationContext)
