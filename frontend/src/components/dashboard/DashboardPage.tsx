import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { LayoutDashboard, RefreshCw } from 'lucide-react'
import { useIssues } from '../../hooks/useIssues'
import { StatsBar } from './StatsBar'
import { FilterBar } from './FilterBar'
import { ExportButton } from './ExportButton'
import { IssueTable } from './IssueTable'
import { Spinner } from '../ui/Spinner'
import type { IssueFilters } from '../../types'

export function DashboardPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [filters, setFilters] = useState<IssueFilters>({
    property: searchParams.get('property') || '',
    urgency: searchParams.get('urgency') || '',
  })

  const { issues, isLoading, changeStatus, refetch } = useIssues(filters)

  const handleFilterChange = (newFilters: IssueFilters) => {
    setFilters(newFilters)
    const params = new URLSearchParams()
    if (newFilters.property) params.set('property', newFilters.property)
    if (newFilters.urgency) params.set('urgency', newFilters.urgency)
    setSearchParams(params)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 dark:bg-primary-900/30">
            <LayoutDashboard size={20} className="text-primary-600 dark:text-primary-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Issue Dashboard</h2>
            <p className="text-sm text-gray-500">Track and manage maintenance issues</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={refetch}
            className="flex items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            <RefreshCw size={14} />
            Refresh
          </button>
          <ExportButton issues={issues} />
        </div>
      </div>

      <div className="space-y-5">
        <StatsBar issues={issues} />
        <FilterBar filters={filters} onChange={handleFilterChange} />
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Spinner size={32} />
          </div>
        ) : (
          <IssueTable issues={issues} onStatusChange={changeStatus} />
        )}
      </div>
    </div>
  )
}
