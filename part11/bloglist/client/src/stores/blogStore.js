import { create } from 'zustand'
import blogService from '../services/blogs'

export const useBlogStore = create((set) => ({
  // null means that the blogs are not loaded yet
  blogs: null,
  actions: {
    initialize: async () => {
      const blogs = await blogService.getAll()
      set({ blogs })
    },
    createBlog: async (newBlog) => {
      const blog = await blogService.create(newBlog)
      set((state) => ({ blogs: state.blogs.concat(blog) }))
    },
    likeBlog: async (blog) => {
      const changedBlog = { ...blog, likes: blog.likes + 1, user: blog.user.id }
      const updated = await blogService.update(blog.id, changedBlog)
      set((state) => ({
        blogs: state.blogs.map((b) => (b.id === updated.id ? updated : b)),
      }))
    },
    deleteBlog: async (id) => {
      await blogService.remove(id)
      set((state) => ({ blogs: state.blogs.filter((b) => b.id !== id) }))
    },
    commentBlog: async (id, comment) => {
      const updated = await blogService.addComment(id, comment)
      set((state) => ({
        blogs: state.blogs.map((b) => (b.id === updated.id ? updated : b)),
      }))
    },
  },
}))

export const useBlogs = () => useBlogStore((state) => state.blogs)
export const useBlogActions = () => useBlogStore((state) => state.actions)
