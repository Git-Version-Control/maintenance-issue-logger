import { STATUSES } from '../../config/constants'
import type { IssueStatus } from '../../types'

interface StatusDropdownProps {
  value: IssueStatus
  onChange: (status: IssueStatus) => void
}

export function StatusDropdown({ value, onChange }: StatusDropdownProps) {
  const colorMap: Record<IssueStatus, string> = {
    Open: 'text-blue-700 bg-blue-50 border-blue-200 dark:text-blue-400 dark:bg-blue-900/20 dark:border-blue-800',
    'In Progress': 'text-amber-700 bg-amber-50 border-amber-200 dark:text-amber-400 dark:bg-amber-900/20 dark:border-amber-800',
    Resolved: 'text-emerald-700 bg-emerald-50 border-emerald-200 dark:text-emerald-400 dark:bg-emerald-900/20 dark:border-emerald-800',
  }

  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as IssueStatus)}
      className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-medium outline-none transition-colors ${colorMap[value]}`}
    >
      {STATUSES.map((s) => (
        <option key={s} value={s}>
          {s}
        </option>
      ))}
    </select>
  )
}
