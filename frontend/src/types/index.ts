import type { PROPERTIES, CATEGORIES, URGENCIES, STATUSES } from '../config/constants'

// ── Derived Union Types ─────────────────────────────────────────────
export type PropertyName = (typeof PROPERTIES)[number]
export type IssueCategory = (typeof CATEGORIES)[number]
export type Urgency = (typeof URGENCIES)[number]
export type IssueStatus = (typeof STATUSES)[number]

// ── Form Values (what the user submits) ─────────────────────────────
export interface IssueFormValues {
  propertyName: string
  issueCategory: string
  urgency: string
  description: string
}

// ── Issue Record (what comes from the database) ─────────────────────
export interface IssueRecord {
  id: string
  ticketNumber: string
  propertyName: string
  issueCategory: string
  urgency: Urgency
  description: string
  photoUrl: string | null
  photoName: string | null
  status: IssueStatus
  submittedBy: string | null
  createdAt: string
}

// ── Database Row (snake_case from Supabase) ─────────────────────────
export interface IssueRow {
  id: string
  ticket_number: string
  property_name: string
  issue_category: string
  urgency: string
  description: string
  photo_url: string | null
  photo_name: string | null
  status: string
  submitted_by: string | null
  created_at: string
}

// ── API Payloads ────────────────────────────────────────────────────
export interface CreateIssuePayload {
  propertyName: string
  issueCategory: string
  urgency: string
  description: string
  file: File | null
}

// ── Filter State ────────────────────────────────────────────────────
export interface IssueFilters {
  property: string
  urgency: string
}
