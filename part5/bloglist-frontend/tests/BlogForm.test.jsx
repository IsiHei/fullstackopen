import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogForm from '../src/components/BlogForm'

test('the form calls the event handler with the right details', async () => {
  const createBlog = vi.fn()
  const user = userEvent.setup()

  render(<BlogForm createBlog={createBlog} />)

  await user.type(screen.getByLabelText('title'), 'Testing forms')
  await user.type(screen.getByLabelText('author'), 'Bob')
  await user.type(screen.getByLabelText('url'), 'http://example.com/forms')
  await user.click(screen.getByRole('button', { name: 'create' }))

  expect(createBlog.mock.calls).toHaveLength(1)
  expect(createBlog.mock.calls[0][0]).toEqual({
    title: 'Testing forms',
    author: 'Bob',
    url: 'http://example.com/forms'
  })
})
