import { ClipboardList, Clock, Loader2, CheckCircle2 } from 'lucide-react'
import type { IssueRecord } from '../../types'

interface StatsBarProps {
  issues: IssueRecord[]
}

export function StatsBar({ issues }: StatsBarProps) {
  const total = issues.length
  const open = issues.filter((i) => i.status === 'Open').length
  const inProgress = issues.filter((i) => i.status === 'In Progress').length
  const resolved = issues.filter((i) => i.status === 'Resolved').length

  const stats = [
    { label: 'Total', value: total, icon: ClipboardList, color: 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-800' },
    { label: 'Open', value: open, icon: Clock, color: 'text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/30' },
    { label: 'In Progress', value: inProgress, icon: Loader2, color: 'text-amber-600 bg-amber-100 dark:text-amber-400 dark:bg-amber-900/30' },
    { label: 'Resolved', value: resolved, icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-100 dark:text-emerald-400 dark:bg-emerald-900/30' },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900"
        >
          <div className="flex items-center gap-3">
            <div className={`rounded-lg p-2 ${stat.color}`}>
              <stat.icon size={18} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
              <p className="text-xs text-gray-500">{stat.label}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
