import { z } from 'zod'
import { PROPERTIES, CATEGORIES, URGENCIES } from '../config/constants'

export const issueFormSchema = z.object({
  propertyName: z
    .string()
    .min(1, 'Property name is required')
    .refine((val) => (PROPERTIES as readonly string[]).includes(val), {
      message: 'Please select a valid property',
    }),
  issueCategory: z
    .string()
    .min(1, 'Issue category is required')
    .refine((val) => (CATEGORIES as readonly string[]).includes(val), {
      message: 'Please select a valid category',
    }),
  urgency: z
    .string()
    .min(1, 'Urgency level is required')
    .refine((val) => (URGENCIES as readonly string[]).includes(val), {
      message: 'Please select an urgency level',
    }),
  description: z
    .string()
    .min(10, 'Description must be at least 10 characters')
    .max(1000, 'Description must be under 1000 characters'),
})

export type IssueFormSchema = z.infer<typeof issueFormSchema>
