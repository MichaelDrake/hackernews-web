import type { Stats } from '../api/types'

interface Props {
  stats: Stats | null
}

export function StatsPanel({ stats }: Props) {
  if (!stats) return null

  const byFilter = Object.entries(stats.requests_by_filter)

  return (
    <section className="stats" aria-label="Usage stats">
      <h2>Usage</h2>
      <dl className="stat-grid">
        <div>
          <dt>Requests</dt>
          <dd>{stats.total_requests}</dd>
        </div>
        <div>
          <dt>Errors</dt>
          <dd>{stats.error_count}</dd>
        </div>
        <div>
          <dt>Avg duration</dt>
          <dd>{Math.round(stats.average_duration_ms)} ms</dd>
        </div>
      </dl>
      {byFilter.length > 0 && (
        <ul className="by-filter">
          {byFilter.map(([name, count]) => (
            <li key={name}>
              <span>{name}</span>
              <span>{count}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
