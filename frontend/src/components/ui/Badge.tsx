import type { Urgency, IssueStatus } from '../../types'

const urgencyStyles: Record<Urgency, string> = {
  Low: 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800',
  Medium: 'bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-800',
  High: 'bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800',
}

const statusStyles: Record<IssueStatus, string> = {
  Open: 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800',
  'In Progress': 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800',
  Resolved: 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800',
}

interface BadgeProps {
  variant: 'urgency' | 'status'
  value: Urgency | IssueStatus
}

export function Badge({ variant, value }: BadgeProps) {
  const styles = variant === 'urgency'
    ? urgencyStyles[value as Urgency]
    : statusStyles[value as IssueStatus]

  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles}`}>
      {variant === 'urgency' && (
        <span
          className={`mr-1.5 h-1.5 w-1.5 rounded-full ${
            value === 'High' ? 'bg-red-500' : value === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'
          }`}
        />
      )}
      {value}
    </span>
  )
}
