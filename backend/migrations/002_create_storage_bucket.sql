-- ═══════════════════════════════════════════════════════════════════
-- Migration 002: Storage bucket for issue photos
-- ═══════════════════════════════════════════════════════════════════

INSERT INTO storage.buckets (id, name, public)
VALUES ('issue-photos', 'issue-photos', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "allow_upload_photos"
  ON storage.objects FOR INSERT TO anon, authenticated
  WITH CHECK (bucket_id = 'issue-photos');

CREATE POLICY "allow_read_photos"
  ON storage.objects FOR SELECT TO anon, authenticated
  USING (bucket_id = 'issue-photos');
