// ── Property Names (5 sample properties) ────────────────────────────
export const PROPERTIES = [
  'Sunset Villa',
  'Ocean Breeze Apartments',
  'Downtown Loft 12B',
  'Greenfield Residence',
  'Palm Court Hotel',
] as const

// ── Issue Categories ────────────────────────────────────────────────
export const CATEGORIES = [
  'Plumbing',
  'Electrical',
  'AC/HVAC',
  'Furniture',
  'Cleaning',
  'Other',
] as const

// ── Urgency Levels ──────────────────────────────────────────────────
export const URGENCIES = ['Low', 'Medium', 'High'] as const

// ── Issue Statuses ──────────────────────────────────────────────────
export const STATUSES = ['Open', 'In Progress', 'Resolved'] as const

// ── File Upload Limits ──────────────────────────────────────────────
export const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB
export const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
