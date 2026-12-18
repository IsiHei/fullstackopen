import { create } from 'zustand'
import blogService from '../services/blogs'
import loginService from '../services/login'
import persistentUser from '../services/persistentUser'

export const useUserStore = create((set) => ({
  user: null,
  actions: {
    initialize: () => {
      const user = persistentUser.getUser()
      if (user) {
        blogService.setToken(user.token)
        set({ user })
      }
    },
    login: async (username, password) => {
      const user = await loginService.login({ username, password })
      persistentUser.saveUser(user)
      blogService.setToken(user.token)
      set({ user })
      return user
    },
    logout: () => {
      persistentUser.removeUser()
      blogService.setToken(null)
      set({ user: null })
    },
  },
}))

export const useUser = () => useUserStore((state) => state.user)
export const useUserActions = () => useUserStore((state) => state.actions)
