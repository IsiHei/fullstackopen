import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router-dom'

vi.mock('../src/services/blogs', () => ({
  default: { update: vi.fn() },
}))

import blogService from '../src/services/blogs'
import Blog from '../src/components/Blog'
import { useBlogStore } from '../src/stores/blogStore'
import { useUserStore } from '../src/stores/userStore'

const blog = {
  id: '1',
  title: 'Testing React',
  author: 'Anna',
  url: 'http://example.com/testing',
  likes: 5,
  comments: ['nice'],
  user: { id: '10', username: 'anna', name: 'Anna A' },
}

const renderBlog = (user) => {
  useBlogStore.setState({ blogs: [blog] })
  useUserStore.setState({ user })

  render(
    <MemoryRouter initialEntries={['/blogs/1']}>
      <Routes>
        <Route path="/blogs/:id" element={<Blog />} />
      </Routes>
    </MemoryRouter>,
  )
}

test('shows the blog but no like or delete when not logged in', () => {
  renderBlog(null)

  expect(screen.getByText('Testing React')).toBeVisible()
  expect(screen.getByText('http://example.com/testing')).toBeVisible()
  expect(screen.getByText('likes 5')).toBeVisible()
  expect(screen.getByText('nice')).toBeVisible()
  expect(screen.queryByRole('button', { name: 'like' })).toBeNull()
  expect(screen.queryByRole('button', { name: 'delete' })).toBeNull()
})

test('shows only the like button to a user who is not the creator', () => {
  renderBlog({ username: 'bob' })

  expect(screen.getByRole('button', { name: 'like' })).toBeVisible()
  expect(screen.queryByRole('button', { name: 'delete' })).toBeNull()
})

test('shows also the delete button to the creator', () => {
  renderBlog({ username: 'anna' })

  expect(screen.getByRole('button', { name: 'like' })).toBeVisible()
  expect(screen.getByRole('button', { name: 'delete' })).toBeVisible()
})

test('clicking like shows one more like', async () => {
  blogService.update.mockResolvedValue({ ...blog, likes: 6 })
  const user = userEvent.setup()
  renderBlog({ username: 'bob' })

  await user.click(screen.getByRole('button', { name: 'like' }))

  expect(blogService.update.mock.calls[0][1].likes).toBe(6)
  expect(await screen.findByText('likes 6')).toBeVisible()
})
