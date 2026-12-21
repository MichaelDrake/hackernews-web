import type { Entry } from '../api/types'

interface Props {
  entries: Entry[]
}

export function EntriesTable({ entries }: Props) {
  if (entries.length === 0) {
    return <p className="muted">No entries match this filter.</p>
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th className="num">#</th>
            <th>Title</th>
            <th className="num">Words</th>
            <th className="num">Points</th>
            <th className="num">Comments</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <tr key={entry.number}>
              <td className="num muted">{entry.number}</td>
              <td>{entry.title}</td>
              <td className="num">{entry.words}</td>
              <td className="num">{entry.points}</td>
              <td className="num">{entry.comments}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
