import { useContext } from 'react'
import NotificationContext from '../NotificationContext'

export const useNotification = () => useContext(NotificationContext).message

export const useNotify = () => useContext(NotificationContext).notify
