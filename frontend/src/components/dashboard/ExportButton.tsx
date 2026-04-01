import { Download } from 'lucide-react'
import { exportIssuesToCsv } from '../../utils/exportCsv'
import type { IssueRecord } from '../../types'

export function ExportButton({ issues }: { issues: IssueRecord[] }) {
  return (
    <button
      onClick={() => exportIssuesToCsv(issues)}
      disabled={issues.length === 0}
      className="flex items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
    >
      <Download size={14} />
      Export CSV
    </button>
  )
}
