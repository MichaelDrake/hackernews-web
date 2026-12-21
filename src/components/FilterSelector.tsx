const DESCRIPTIONS: Record<string, string> = {
  long_title_filter: 'More than 5 words, most comments first',
  short_title_filter: '5 words or fewer, fewest points first',
}

interface Props {
  filters: string[]
  selected: string | null
  disabled: boolean
  onSelect: (filter: string) => void
}

export function FilterSelector({ filters, selected, disabled, onSelect }: Props) {
  return (
    <div className="filters" role="group" aria-label="Filters">
      {filters.map((filter) => (
        <button
          key={filter}
          type="button"
          className="filter"
          aria-pressed={filter === selected}
          disabled={disabled}
          onClick={() => onSelect(filter)}
        >
          <span className="filter-name">{filter}</span>
          {DESCRIPTIONS[filter] && <span className="filter-desc">{DESCRIPTIONS[filter]}</span>}
        </button>
      ))}
    </div>
  )
}
