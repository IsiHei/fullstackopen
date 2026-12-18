import { create } from 'zustand'

let timeout = null

const useNotificationStore = create((set) => ({
  message: '',
  actions: {
    showNotification: (message) => {
      // stop the old timer so it does not hide the new message too early
      clearTimeout(timeout)
      set({ message })
      timeout = setTimeout(() => set({ message: '' }), 5000)
    },
  },
}))

export const useNotification = () => useNotificationStore((state) => state.message)
export const useNotificationActions = () => useNotificationStore((state) => state.actions)
