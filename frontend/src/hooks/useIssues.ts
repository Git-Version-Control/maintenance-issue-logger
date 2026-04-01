import { useState, useEffect, useCallback } from 'react'
import { fetchIssues, updateIssueStatus } from '../lib/api/issueApi'
import { useAuth } from '../contexts/AuthContext'
import type { IssueRecord, IssueStatus, IssueFilters } from '../types'
import toast from 'react-hot-toast'

export function useIssues(filters: IssueFilters) {
  const { user, isAdmin } = useAuth()
  const [issues, setIssues] = useState<IssueRecord[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Non-admin users only see their own tickets
  const userIdFilter = isAdmin ? undefined : user?.id

  const loadIssues = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const data = await fetchIssues(filters, userIdFilter)
      setIssues(data)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load issues'
      setError(message)
      toast.error(message)
    } finally {
      setIsLoading(false)
    }
  }, [filters.property, filters.urgency, userIdFilter])

  useEffect(() => {
    loadIssues()
  }, [loadIssues])

  const changeStatus = async (id: string, newStatus: IssueStatus) => {
    const previousIssues = [...issues]
    setIssues((prev) =>
      prev.map((issue) => (issue.id === id ? { ...issue, status: newStatus } : issue))
    )

    try {
      await updateIssueStatus(id, newStatus)
      toast.success('Status updated')
    } catch (err) {
      setIssues(previousIssues)
      const message = err instanceof Error ? err.message : 'Failed to update status'
      toast.error(message)
    }
  }

  return { issues, isLoading, error, refetch: loadIssues, changeStatus }
}
