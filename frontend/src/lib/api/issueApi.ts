import { supabase } from '../supabase'
import type { IssueRecord, IssueRow, IssueStatus, IssueFilters } from '../../types'

// ── Row → Record Mapper (snake_case → camelCase) ────────────────────
function mapRowToRecord(row: IssueRow): IssueRecord {
  return {
    id: row.id,
    ticketNumber: row.ticket_number,
    propertyName: row.property_name,
    issueCategory: row.issue_category,
    urgency: row.urgency as IssueRecord['urgency'],
    description: row.description,
    photoUrl: row.photo_url,
    photoName: row.photo_name,
    status: row.status as IssueRecord['status'],
    submittedBy: row.submitted_by,
    createdAt: row.created_at,
  }
}

// ── Upload Photo to Supabase Storage ────────────────────────────────
export async function uploadPhoto(
  file: File,
  ticketNumber: string
): Promise<{ photoUrl: string; photoName: string }> {
  const ext = file.name.split('.').pop() || 'jpg'
  const filePath = `${ticketNumber}-${Date.now()}.${ext}`

  const { error } = await supabase.storage
    .from('issue-photos')
    .upload(filePath, file, { contentType: file.type })

  if (error) throw new Error(`Photo upload failed: ${error.message}`)

  const { data: urlData } = supabase.storage
    .from('issue-photos')
    .getPublicUrl(filePath)

  return { photoUrl: urlData.publicUrl, photoName: file.name }
}

// ── Create a New Issue ──────────────────────────────────────────────
export async function createIssue(payload: {
  propertyName: string
  issueCategory: string
  urgency: string
  description: string
  file: File | null
}): Promise<IssueRecord> {
  // 1. Get current user
  const { data: { user } } = await supabase.auth.getUser()

  // 2. Generate ticket number via RPC
  const { data: ticketNumber, error: rpcError } = await supabase.rpc('generate_ticket_number')
  if (rpcError || !ticketNumber) {
    throw new Error(`Failed to generate ticket number: ${rpcError?.message || 'Unknown error'}`)
  }

  // 3. Upload photo if provided
  let photoUrl: string | null = null
  let photoName: string | null = null
  if (payload.file) {
    const result = await uploadPhoto(payload.file, ticketNumber)
    photoUrl = result.photoUrl
    photoName = result.photoName
  }

  // 4. Insert row with submitted_by
  const { data, error } = await supabase
    .from('maintenance_issues')
    .insert({
      ticket_number: ticketNumber,
      property_name: payload.propertyName,
      issue_category: payload.issueCategory,
      urgency: payload.urgency,
      description: payload.description,
      photo_url: photoUrl,
      photo_name: photoName,
      submitted_by: user?.id ?? null,
    })
    .select()
    .single()

  if (error || !data) {
    throw new Error(`Failed to create issue: ${error?.message || 'Unknown error'}`)
  }

  return mapRowToRecord(data as IssueRow)
}

// ── Fetch Issues (admin sees all, user sees own) ────────────────────
export async function fetchIssues(
  filters?: IssueFilters,
  userIdFilter?: string
): Promise<IssueRecord[]> {
  let query = supabase
    .from('maintenance_issues')
    .select('*')
    .order('created_at', { ascending: false })

  // Non-admin users only see their own tickets
  if (userIdFilter) {
    query = query.eq('submitted_by', userIdFilter)
  }

  if (filters?.property) {
    query = query.eq('property_name', filters.property)
  }
  if (filters?.urgency) {
    query = query.eq('urgency', filters.urgency)
  }

  const { data, error } = await query

  if (error) throw new Error(`Failed to fetch issues: ${error.message}`)

  return (data as IssueRow[]).map(mapRowToRecord)
}

// ── Update Issue Status ─────────────────────────────────────────────
export async function updateIssueStatus(id: string, status: IssueStatus): Promise<void> {
  const { error } = await supabase
    .from('maintenance_issues')
    .update({ status })
    .eq('id', id)

  if (error) throw new Error(`Failed to update status: ${error.message}`)
}
