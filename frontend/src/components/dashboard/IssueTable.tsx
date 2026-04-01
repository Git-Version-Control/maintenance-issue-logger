import type { IssueRecord, IssueStatus } from '../../types'
import { IssueRow } from './IssueRow'
import { EmptyState } from '../ui/EmptyState'

interface IssueTableProps {
  issues: IssueRecord[]
  onStatusChange: (id: string, status: IssueStatus) => void
}

export function IssueTable({ issues, onStatusChange }: IssueTableProps) {
  if (issues.length === 0) return <EmptyState />

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
      <table className="w-full min-w-[700px] text-left">
        <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800/50">
          <tr>
            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Ticket #</th>
            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Property</th>
            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Category</th>
            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Urgency</th>
            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Date</th>
            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Status</th>
            <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-gray-500">Photo</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white dark:divide-gray-800 dark:bg-gray-900">
          {issues.map((issue) => (
            <IssueRow key={issue.id} issue={issue} onStatusChange={onStatusChange} />
          ))}
        </tbody>
      </table>
    </div>
  )
}
