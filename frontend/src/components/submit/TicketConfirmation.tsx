import { CheckCircle2, ArrowRight, Image } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { IssueRecord } from '../../types'
import { Badge } from '../ui/Badge'
import { formatDate } from '../../utils/formatDate'

interface TicketConfirmationProps {
  issue: IssueRecord
  onSubmitAnother: () => void
}

export function TicketConfirmation({ issue, onSubmitAnother }: TicketConfirmationProps) {
  return (
    <div className="space-y-6">
      {/* Success Header */}
      <div className="text-center">
        <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
          <CheckCircle2 size={32} className="text-green-600 dark:text-green-400" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Issue Submitted!</h2>
        <p className="mt-1 text-sm text-gray-500">Your maintenance request has been logged</p>
      </div>

      {/* Ticket Number */}
      <div className="rounded-lg bg-primary-50 p-4 text-center dark:bg-primary-900/20">
        <p className="text-xs font-medium uppercase tracking-wider text-primary-600 dark:text-primary-400">
          Ticket Number
        </p>
        <p className="mt-1 text-3xl font-bold text-primary-700 dark:text-primary-300">
          {issue.ticketNumber}
        </p>
      </div>

      {/* Submission Summary */}
      <div className="rounded-lg border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
        <div className="border-b border-gray-200 px-4 py-3 dark:border-gray-700">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Submission Summary</h3>
        </div>
        <dl className="divide-y divide-gray-100 dark:divide-gray-700">
          <div className="flex justify-between px-4 py-3">
            <dt className="text-sm text-gray-500">Property</dt>
            <dd className="text-sm font-medium text-gray-900 dark:text-white">{issue.propertyName}</dd>
          </div>
          <div className="flex justify-between px-4 py-3">
            <dt className="text-sm text-gray-500">Category</dt>
            <dd className="text-sm font-medium text-gray-900 dark:text-white">{issue.issueCategory}</dd>
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <dt className="text-sm text-gray-500">Urgency</dt>
            <dd><Badge variant="urgency" value={issue.urgency} /></dd>
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <dt className="text-sm text-gray-500">Status</dt>
            <dd><Badge variant="status" value={issue.status} /></dd>
          </div>
          <div className="flex justify-between px-4 py-3">
            <dt className="text-sm text-gray-500">Submitted</dt>
            <dd className="text-sm font-medium text-gray-900 dark:text-white">{formatDate(issue.createdAt)}</dd>
          </div>
          <div className="px-4 py-3">
            <dt className="mb-1 text-sm text-gray-500">Description</dt>
            <dd className="text-sm text-gray-900 dark:text-white">{issue.description}</dd>
          </div>
          {issue.photoUrl && (
            <div className="px-4 py-3">
              <dt className="mb-2 text-sm text-gray-500">Attached Photo</dt>
              <dd>
                <a href={issue.photoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-primary-600 hover:underline">
                  <Image size={14} />
                  {issue.photoName || 'View photo'}
                </a>
              </dd>
            </div>
          )}
        </dl>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          onClick={onSubmitAnother}
          className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          Submit Another Issue
        </button>
        <Link
          to="/dashboard"
          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
        >
          View Dashboard
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  )
}
