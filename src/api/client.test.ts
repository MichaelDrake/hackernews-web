import { describe, expect, it, vi } from 'vitest'
import { API_URL, ApiError, getEntries, getFilters } from './client'

function mockFetch(response: Response) {
  return vi.spyOn(globalThis, 'fetch').mockResolvedValue(response)
}

describe('api client', () => {
  it('calls the proxied path and returns JSON', async () => {
    const fetchMock = mockFetch(Response.json(['long_title_filter']))

    await expect(getFilters()).resolves.toEqual(['long_title_filter'])
    expect(fetchMock).toHaveBeenCalledWith(`${API_URL}/filters`)
  })

  it('encodes the filter name', async () => {
    const fetchMock = mockFetch(Response.json([]))

    await getEntries('a b')
    expect(fetchMock).toHaveBeenCalledWith(`${API_URL}/entries?filter=a%20b`)
  })

  it('throws the FastAPI detail on errors', async () => {
    mockFetch(Response.json({ detail: 'unavailable' }, { status: 502 }))

    const error = await getEntries('long_title_filter').catch((e: unknown) => e)
    expect(error).toBeInstanceOf(ApiError)
    expect(error).toMatchObject({ status: 502, message: 'unavailable' })
  })

  it('explains when the API is unreachable', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'))

    await expect(getFilters()).rejects.toThrow(/Cannot reach the crawler API/)
  })
})
