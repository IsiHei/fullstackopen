import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'

vi.mock('../src/services/blogs', () => ({
  default: { create: vi.fn() },
}))

import blogService from '../src/services/blogs'
import BlogForm from '../src/components/BlogForm'
import { useBlogStore } from '../src/stores/blogStore'

test('the form sends the right details', async () => {
  blogService.create.mockResolvedValue({ id: '1' })
  useBlogStore.setState({ blogs: [] })
  const user = userEvent.setup()

  render(
    <MemoryRouter>
      <BlogForm />
    </MemoryRouter>,
  )

  await user.type(screen.getByLabelText('title'), 'Testing forms')
  await user.type(screen.getByLabelText('author'), 'Bob')
  await user.type(screen.getByLabelText('url'), 'http://example.com/forms')
  await user.click(screen.getByRole('button', { name: 'create' }))

  expect(blogService.create.mock.calls).toHaveLength(1)
  expect(blogService.create.mock.calls[0][0]).toEqual({
    title: 'Testing forms',
    author: 'Bob',
    url: 'http://example.com/forms',
  })
})
