import { FormField } from '../ui/FormField'
import { FileUpload } from '../ui/FileUpload'
import { Spinner } from '../ui/Spinner'
import { PROPERTIES, CATEGORIES, URGENCIES } from '../../config/constants'
import type { useIssueForm } from '../../hooks/useIssueForm'
import { Send } from 'lucide-react'

type IssueFormProps = ReturnType<typeof useIssueForm>

export function IssueForm({ form, file, setFile, isSubmitting, handleSubmit }: IssueFormProps) {
  const { register, formState: { errors }, watch } = form
  const description = watch('description') || ''

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Property Name */}
      <FormField label="Property Name" error={errors.propertyName?.message} required>
        <select
          {...register('propertyName')}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition-colors focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
        >
          <option value="">Select a property...</option>
          {PROPERTIES.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </FormField>

      {/* Issue Category */}
      <FormField label="Issue Category" error={errors.issueCategory?.message} required>
        <select
          {...register('issueCategory')}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition-colors focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
        >
          <option value="">Select a category...</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </FormField>

      {/* Urgency */}
      <FormField label="Urgency Level" error={errors.urgency?.message} required>
        <div className="flex gap-4">
          {URGENCIES.map((u) => {
            const colorClass =
              u === 'High'
                ? 'peer-checked:border-red-500 peer-checked:bg-red-50 peer-checked:text-red-700 dark:peer-checked:bg-red-900/20 dark:peer-checked:text-red-400'
                : u === 'Medium'
                  ? 'peer-checked:border-yellow-500 peer-checked:bg-yellow-50 peer-checked:text-yellow-700 dark:peer-checked:bg-yellow-900/20 dark:peer-checked:text-yellow-400'
                  : 'peer-checked:border-green-500 peer-checked:bg-green-50 peer-checked:text-green-700 dark:peer-checked:bg-green-900/20 dark:peer-checked:text-green-400'

            return (
              <label key={u} className="flex-1 cursor-pointer">
                <input
                  type="radio"
                  {...register('urgency')}
                  value={u}
                  className="peer sr-only"
                />
                <div
                  className={`rounded-lg border border-gray-300 px-4 py-2.5 text-center text-sm font-medium transition-colors hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-800 ${colorClass}`}
                >
                  {u}
                </div>
              </label>
            )
          })}
        </div>
      </FormField>

      {/* Description */}
      <FormField label="Description" error={errors.description?.message} required>
        <textarea
          {...register('description')}
          rows={4}
          placeholder="Describe the issue in detail..."
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition-colors focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
        />
        <div className="text-right text-xs text-gray-400">
          {description.length}/1000
        </div>
      </FormField>

      {/* Photo Upload */}
      <FormField label="Photo (Optional)">
        <FileUpload file={file} onFileChange={setFile} />
      </FormField>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 dark:focus:ring-offset-gray-900"
      >
        {isSubmitting ? (
          <>
            <Spinner size={18} />
            Submitting...
          </>
        ) : (
          <>
            <Send size={16} />
            Submit Issue
          </>
        )}
      </button>
    </form>
  )
}
