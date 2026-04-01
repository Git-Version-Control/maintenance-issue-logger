import type { IssueRecord } from '../types'
import { formatDateShort } from './formatDate'

export function exportIssuesToCsv(issues: IssueRecord[]): void {
  const headers = ['Ticket #', 'Property', 'Category', 'Urgency', 'Status', 'Date Submitted', 'Description']
  const rows = issues.map((issue) => [
    issue.ticketNumber,
    issue.propertyName,
    issue.issueCategory,
    issue.urgency,
    issue.status,
    formatDateShort(issue.createdAt),
    `"${issue.description.replace(/"/g, '""')}"`,
  ])

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')
  link.href = url
  link.download = `maintenance-issues-${new Date().toISOString().split('T')[0]}.csv`
  link.click()
  URL.revokeObjectURL(url)
}
