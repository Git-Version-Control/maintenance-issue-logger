-- ═══════════════════════════════════════════════════════════════════
-- Migration 001: Maintenance Issues table, sequence, RPC, and RLS
-- ═══════════════════════════════════════════════════════════════════

-- Sequence for ticket numbers
CREATE SEQUENCE IF NOT EXISTS maintenance_ticket_seq START 1;

-- RPC function for atomic ticket number generation
CREATE OR REPLACE FUNCTION generate_ticket_number()
RETURNS TEXT AS $$
  SELECT 'MNT-' || lpad(nextval('maintenance_ticket_seq')::text, 4, '0');
$$ LANGUAGE sql;

-- Main table
CREATE TABLE IF NOT EXISTS maintenance_issues (
  id              UUID         DEFAULT gen_random_uuid() PRIMARY KEY,
  ticket_number   TEXT         NOT NULL UNIQUE,
  property_name   TEXT         NOT NULL,
  issue_category  TEXT         NOT NULL
                               CHECK (issue_category IN (
                                 'Plumbing', 'Electrical', 'AC/HVAC',
                                 'Furniture', 'Cleaning', 'Other'
                               )),
  urgency         TEXT         NOT NULL
                               CHECK (urgency IN ('Low', 'Medium', 'High')),
  description     TEXT         NOT NULL,
  photo_url       TEXT,
  photo_name      TEXT,
  status          TEXT         NOT NULL DEFAULT 'Open'
                               CHECK (status IN ('Open', 'In Progress', 'Resolved')),
  submitted_by    UUID         REFERENCES auth.users(id),
  created_at      TIMESTAMPTZ  DEFAULT now()
);

-- Indexes for filtering and sorting
CREATE INDEX IF NOT EXISTS idx_issues_property   ON maintenance_issues (property_name);
CREATE INDEX IF NOT EXISTS idx_issues_urgency    ON maintenance_issues (urgency);
CREATE INDEX IF NOT EXISTS idx_issues_status     ON maintenance_issues (status);
CREATE INDEX IF NOT EXISTS idx_issues_created_at ON maintenance_issues (created_at DESC);

-- Row Level Security
ALTER TABLE maintenance_issues ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_select" ON maintenance_issues FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "allow_insert" ON maintenance_issues FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "allow_update" ON maintenance_issues FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
