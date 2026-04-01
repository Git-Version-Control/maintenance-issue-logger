import { Filter, X } from 'lucide-react'
import { PROPERTIES, URGENCIES } from '../../config/constants'
import type { IssueFilters } from '../../types'

interface FilterBarProps {
  filters: IssueFilters
  onChange: (filters: IssueFilters) => void
}

export function FilterBar({ filters, onChange }: FilterBarProps) {
  const hasFilters = filters.property || filters.urgency

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-1.5 text-sm text-gray-500">
        <Filter size={14} />
        <span>Filters:</span>
      </div>

      <select
        value={filters.property}
        onChange={(e) => onChange({ ...filters, property: e.target.value })}
        className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300"
      >
        <option value="">All Properties</option>
        {PROPERTIES.map((p) => (
          <option key={p} value={p}>{p}</option>
        ))}
      </select>

      <select
        value={filters.urgency}
        onChange={(e) => onChange({ ...filters, urgency: e.target.value })}
        className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300"
      >
        <option value="">All Urgencies</option>
        {URGENCIES.map((u) => (
          <option key={u} value={u}>{u}</option>
        ))}
      </select>

      {hasFilters && (
        <button
          onClick={() => onChange({ property: '', urgency: '' })}
          className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-gray-500 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <X size={12} />
          Clear
        </button>
      )}
    </div>
  )
}
