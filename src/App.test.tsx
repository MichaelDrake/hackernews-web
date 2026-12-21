import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import App from './App'
import { API_URL } from './api/client'

const STATS = {
  total_requests: 1,
  requests_by_filter: { long_title_filter: 1 },
  error_count: 0,
  average_duration_ms: 120,
}

function mockApi(entries: Response) {
  vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
    const url = String(input)
    if (url === `${API_URL}/filters`) return Response.json(['long_title_filter', 'short_title_filter'])
    if (url === `${API_URL}/stats`) return Response.json(STATS)
    if (url.startsWith(`${API_URL}/entries`)) return entries
    throw new Error(`unexpected ${url}`)
  })
}

describe('App', () => {
  it('shows entries after choosing a filter', async () => {
    mockApi(
      Response.json([
        { number: 3, title: 'A title with more than five words', points: 42, comments: 7, words: 7 },
      ]),
    )
    render(<App />)

    await userEvent.click(await screen.findByRole('button', { name: /long_title_filter/ }))

    expect(await screen.findByText('A title with more than five words')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /long_title_filter/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(screen.getByLabelText('Usage stats')).toHaveTextContent('120 ms')
  })

  it('shows the API error when Hacker News is unreachable', async () => {
    mockApi(Response.json({ detail: 'Hacker News unreachable' }, { status: 502 }))
    render(<App />)

    await userEvent.click(await screen.findByRole('button', { name: /short_title_filter/ }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Hacker News unreachable')
  })
})
