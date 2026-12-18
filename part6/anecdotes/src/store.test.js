import { beforeEach, describe, expect, it, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'

vi.mock('./services/anecdotes', () => ({
  default: {
    getAll: vi.fn(),
    createNew: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  },
}))

import anecdoteService from './services/anecdotes'
import { useAnecdoteStore, useAnecdotes, useAnecdoteActions } from './store'

const testAnecdotes = [
  { id: '1', content: 'Testing is boring', votes: 1 },
  { id: '2', content: 'Bugs are worse', votes: 8 },
  { id: '3', content: 'Testing saves time', votes: 4 },
]

describe('anecdote store', () => {
  beforeEach(async () => {
    vi.clearAllMocks()
    useAnecdoteStore.setState({ anecdotes: [], filter: '' })

    anecdoteService.getAll.mockResolvedValue(testAnecdotes)
    const { result: actions } = renderHook(() => useAnecdoteActions())
    await act(async () => {
      await actions.current.initialize()
    })
  })

  it('is initialized with the anecdotes from the backend', () => {
    expect(useAnecdoteStore.getState().anecdotes).toEqual(testAnecdotes)
  })

  it('gives the anecdotes sorted by votes', () => {
    const { result: anecdotes } = renderHook(() => useAnecdotes())

    expect(anecdotes.current.map((a) => a.votes)).toEqual([8, 4, 1])
  })

  it('gives only the anecdotes that match the filter', () => {
    const { result: anecdotes } = renderHook(() => useAnecdotes())
    const { result: actions } = renderHook(() => useAnecdoteActions())

    act(() => {
      actions.current.setFilter('testing')
    })

    expect(anecdotes.current.map((a) => a.id)).toEqual(['3', '1'])
  })

  it('voting increases the votes of an anecdote', async () => {
    anecdoteService.update.mockImplementation(async (id, anecdote) => anecdote)
    const { result: anecdotes } = renderHook(() => useAnecdotes())
    const { result: actions } = renderHook(() => useAnecdoteActions())

    await act(async () => {
      await actions.current.vote('1')
    })

    const voted = anecdotes.current.find((a) => a.id === '1')
    expect(voted.votes).toBe(2)
  })
})
