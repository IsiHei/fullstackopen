import { create } from 'zustand'

let timeout = null

const useNotificationStore = create((set) => ({
  message: null,
  type: 'success',
  actions: {
    showNotification: (message, type) => {
      clearTimeout(timeout)
      set({ message, type })
      timeout = setTimeout(() => set({ message: null }), 5000)
    },
  },
}))

export const useNotificationMessage = () =>
  useNotificationStore((state) => state.message)
export const useNotificationType = () =>
  useNotificationStore((state) => state.type)
export const useNotificationActions = () =>
  useNotificationStore((state) => state.actions)
