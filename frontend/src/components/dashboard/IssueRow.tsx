import { Image } from 'lucide-react'
import type { IssueRecord, IssueStatus } from '../../types'
import { Badge } from '../ui/Badge'
import { StatusDropdown } from '../ui/StatusDropdown'
import { formatDateShort } from '../../utils/formatDate'

interface IssueRowProps {
  issue: IssueRecord
  onStatusChange: (id: string, status: IssueStatus) => void
}

export function IssueRow({ issue, onStatusChange }: IssueRowProps) {
  return (
    <tr className="border-b border-gray-100 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800/50">
      <td className="whitespace-nowrap px-4 py-3 text-sm font-mono font-semibold text-primary-600 dark:text-primary-400">
        {issue.ticketNumber}
      </td>
      <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">
        {issue.propertyName}
      </td>
      <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
        {issue.issueCategory}
      </td>
      <td className="px-4 py-3">
        <Badge variant="urgency" value={issue.urgency} />
      </td>
      <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-500">
        {formatDateShort(issue.createdAt)}
      </td>
      <td className="px-4 py-3">
        <StatusDropdown
          value={issue.status}
          onChange={(status) => onStatusChange(issue.id, status)}
        />
      </td>
      <td className="px-4 py-3 text-center">
        {issue.photoUrl ? (
          <a
            href={issue.photoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex text-gray-400 hover:text-primary-600"
            title="View photo"
          >
            <Image size={16} />
          </a>
        ) : (
          <span className="text-gray-300 dark:text-gray-600">—</span>
        )}
      </td>
    </tr>
  )
}
