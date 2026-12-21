import { useCallback, useEffect, useState } from 'react'
import { getEntries, getFilters, getStats } from './api/client'
import type { Entry, Stats } from './api/types'
import { EntriesTable } from './components/EntriesTable'
import { FilterSelector } from './components/FilterSelector'
import { StatsPanel } from './components/StatsPanel'
import './App.css'

function message(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

function App() {
  const [filters, setFilters] = useState<string[]>([])
  const [selected, setSelected] = useState<string | null>(null)
  const [entries, setEntries] = useState<Entry[] | null>(null)
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Stats are secondary; a failure here shouldn't hide the main error.
  const refreshStats = useCallback(() => {
    getStats().then(setStats, () => {})
  }, [])

  useEffect(() => {
    getFilters().then(setFilters, (e: unknown) => setError(message(e)))
    refreshStats()
  }, [refreshStats])

  async function selectFilter(filter: string) {
    setSelected(filter)
    setLoading(true)
    setError(null)
    try {
      setEntries(await getEntries(filter))
    } catch (e) {
      setEntries(null)
      setError(message(e))
    } finally {
      setLoading(false)
      // Every /entries call writes a usage row, success or not.
      refreshStats()
    }
  }

  return (
    <main className="app">
      <header>
        <h1>Hacker News Crawler</h1>
        <p className="muted">Top 30 front-page entries, filtered by title length.</p>
      </header>

      <FilterSelector
        filters={filters}
        selected={selected}
        disabled={loading}
        onSelect={selectFilter}
      />

      {error && (
        <div className="error" role="alert">
          {error}
        </div>
      )}

      <section className="results" aria-busy={loading}>
        {loading && <p className="muted">Crawling Hacker News…</p>}
        {!loading && entries && <EntriesTable entries={entries} />}
        {!loading && !entries && !error && (
          <p className="muted">Pick a filter to crawl the front page.</p>
        )}
      </section>

      <StatsPanel stats={stats} />
    </main>
  )
}

export default App
