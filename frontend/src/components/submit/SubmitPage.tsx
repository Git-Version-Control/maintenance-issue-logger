import { useIssueForm } from '../../hooks/useIssueForm'
import { IssueForm } from './IssueForm'
import { TicketConfirmation } from './TicketConfirmation'
import { ClipboardList } from 'lucide-react'

export function SubmitPage() {
  const issueForm = useIssueForm()

  return (
    <div className="mx-auto max-w-xl px-4 py-8 sm:px-6">
      {issueForm.submittedIssue ? (
        <TicketConfirmation
          issue={issueForm.submittedIssue}
          onSubmitAnother={issueForm.resetAll}
        />
      ) : (
        <>
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/30">
              <ClipboardList size={24} className="text-primary-600 dark:text-primary-400" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Submit a Maintenance Issue
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Fill out the form below to log a new maintenance request
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900">
            <IssueForm {...issueForm} />
          </div>
        </>
      )}
    </div>
  )
}
