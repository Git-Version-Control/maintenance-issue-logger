import { Inbox } from 'lucide-react'

interface EmptyStateProps {
  title?: string
  description?: string
}

export function EmptyState({
  title = 'No issues found',
  description = 'Submit a maintenance issue to get started, or adjust your filters.',
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 px-6 py-16 dark:border-gray-700">
      <Inbox size={48} className="mb-4 text-gray-300 dark:text-gray-600" />
      <h3 className="text-sm font-medium text-gray-900 dark:text-white">{title}</h3>
      <p className="mt-1 text-sm text-gray-500">{description}</p>
    </div>
  )
}
