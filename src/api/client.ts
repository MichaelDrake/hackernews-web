import type { Entry, Stats } from './types'

// The API sends CORS headers, so the browser calls it directly. Override with VITE_API_URL.
export const API_URL = 'https://bkw0mbwx49.execute-api.us-east-1.amazonaws.com'

export class ApiError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

async function request<T>(path: string): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${API_URL}${path}`)
  } catch {
    throw new ApiError(0, `Cannot reach the crawler API at ${API_URL}.`)
  }
  if (!response.ok) {
    throw new ApiError(response.status, await errorDetail(response))
  }
  return (await response.json()) as T
}

// FastAPI errors look like {"detail": "..."}; gateway errors may not be JSON.
async function errorDetail(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as { detail?: unknown }
    if (typeof body.detail === 'string') return body.detail
  } catch {
    // not JSON
  }
  if (response.status >= 500) {
    return `Crawler API error (${response.status}).`
  }
  return `Request failed (${response.status})`
}

export const getFilters = () => request<string[]>('/filters')

export const getEntries = (filter: string) =>
  request<Entry[]>(`/entries?filter=${encodeURIComponent(filter)}`)

export const getStats = () => request<Stats>('/stats')
