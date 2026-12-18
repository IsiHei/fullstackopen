import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from '../src/components/Blog'

const blog = {
  id: '1',
  title: 'Testing React',
  author: 'Anna',
  url: 'http://example.com/testing',
  likes: 5,
  user: { id: '10', username: 'anna', name: 'Anna A' }
}

test('shows the blog but no buttons when not logged in', () => {
  render(<Blog blog={blog} user={null} />)

  expect(screen.getByText('Testing React')).toBeVisible()
  expect(screen.getByText('Anna')).toBeVisible()
  expect(screen.getByText('http://example.com/testing')).toBeVisible()
  expect(screen.getByText('likes 5')).toBeVisible()
  expect(screen.queryAllByRole('button')).toHaveLength(0)
})

test('shows only the like button to a user who is not the creator', () => {
  render(<Blog blog={blog} user={{ username: 'bob' }} />)

  expect(screen.getByRole('button', { name: 'like' })).toBeVisible()
  expect(screen.queryByRole('button', { name: 'delete' })).toBeNull()
})

test('shows also the delete button to the creator', () => {
  render(<Blog blog={blog} user={{ username: 'anna' }} />)

  expect(screen.getByRole('button', { name: 'like' })).toBeVisible()
  expect(screen.getByRole('button', { name: 'delete' })).toBeVisible()
})

test('clicking like twice calls the event handler twice', async () => {
  const onLike = vi.fn()
  const user = userEvent.setup()

  render(<Blog blog={blog} user={{ username: 'bob' }} onLike={onLike} />)

  const button = screen.getByRole('button', { name: 'like' })
  await user.click(button)
  await user.click(button)

  expect(onLike.mock.calls).toHaveLength(2)
})
