import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { issueFormSchema, type IssueFormSchema } from '../lib/validation'
import { createIssue } from '../lib/api/issueApi'
import type { IssueRecord } from '../types'
import toast from 'react-hot-toast'

export function useIssueForm() {
  const [file, setFile] = useState<File | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submittedIssue, setSubmittedIssue] = useState<IssueRecord | null>(null)

  const form = useForm<IssueFormSchema>({
    resolver: zodResolver(issueFormSchema),
    defaultValues: {
      propertyName: '',
      issueCategory: '',
      urgency: '',
      description: '',
    },
  })

  const handleSubmit = form.handleSubmit(async (values) => {
    setIsSubmitting(true)
    try {
      const issue = await createIssue({
        ...values,
        file,
      })
      setSubmittedIssue(issue)
      toast.success(`Ticket ${issue.ticketNumber} created successfully!`)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to submit issue'
      toast.error(message)
      console.error('Submit error:', err)
    } finally {
      setIsSubmitting(false)
    }
  })

  const resetAll = () => {
    form.reset()
    setFile(null)
    setSubmittedIssue(null)
  }

  return {
    form,
    file,
    setFile,
    isSubmitting,
    submittedIssue,
    handleSubmit,
    resetAll,
  }
}
