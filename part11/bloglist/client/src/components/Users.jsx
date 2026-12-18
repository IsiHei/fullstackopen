import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import UserList from './UserList'
import User from './User'
import userService from '../services/users'
import { useNotificationActions } from '../stores/notificationStore'
import { getErrorMessage } from '../utils'

const Users = () => {
  const [users, setUsers] = useState(null)
  const { showNotification } = useNotificationActions()

  useEffect(() => {
    const getUsers = async () => {
      try {
        const allUsers = await userService.getAll()
        setUsers(allUsers)
      } catch (error) {
        showNotification(getErrorMessage(error), 'error')
      }
    }
    getUsers()
  }, [showNotification])

  if (!users) {
    return <div>loading...</div>
  }

  return (
    <Routes>
      <Route path="/" element={<UserList users={users} />} />
      <Route path="/:id" element={<User users={users} />} />
    </Routes>
  )
}

export default Users
