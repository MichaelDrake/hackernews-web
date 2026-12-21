// Mirrors the response models in hackernews-crawler/src/hn_crawler/api.py.

export interface Entry {
  number: number
  title: string
  points: number
  comments: number
  words: number
}

export interface Stats {
  total_requests: number
  requests_by_filter: Record<string, number>
  error_count: number
  average_duration_ms: number
}
