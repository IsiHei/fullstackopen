import { render, screen } from '@testing-library/react'
import { test, expect } from 'vitest'
import Todo from './Todo'

test('shows the text of a todo that is not done', () => {
  render(<Todo todo={{ text: 'Learn Docker', done: false }} />)

  expect(screen.getByText('Learn Docker')).toBeDefined()
  expect(screen.getByText('This todo is not done')).toBeDefined()
  expect(screen.getByText('Set as done')).toBeDefined()
})
