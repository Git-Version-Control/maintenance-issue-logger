-- ═══════════════════════════════════════════════════════════════════
-- Migration 003: Create demo auth users with roles
-- ═══════════════════════════════════════════════════════════════════
-- Run via Admin API script (recommended):
--   node backend/setup-users.mjs <SUPABASE_URL> <SERVICE_ROLE_KEY>
--
-- OR run this SQL directly in Supabase SQL Editor:
-- ═══════════════════════════════════════════════════════════════════

-- Admin user: admin@gmail.com / admin@123 → role: admin
INSERT INTO auth.users (
  instance_id, id, aud, role, email, encrypted_password,
  email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
  created_at, updated_at, confirmation_token, recovery_token,
  email_change_token_new, email_change
)
VALUES (
  '00000000-0000-0000-0000-000000000000',
  gen_random_uuid(),
  'authenticated',
  'authenticated',
  'admin@gmail.com',
  crypt('admin@123', gen_salt('bf')),
  now(),
  '{"provider": "email", "providers": ["email"], "role": "admin"}'::jsonb,
  '{"full_name": "Admin User"}'::jsonb,
  now(), now(), '', '', '', ''
)
ON CONFLICT (email) DO NOTHING;

-- Regular user: user@gmail.com / user@123 → role: user
INSERT INTO auth.users (
  instance_id, id, aud, role, email, encrypted_password,
  email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
  created_at, updated_at, confirmation_token, recovery_token,
  email_change_token_new, email_change
)
VALUES (
  '00000000-0000-0000-0000-000000000000',
  gen_random_uuid(),
  'authenticated',
  'authenticated',
  'user@gmail.com',
  crypt('user@123', gen_salt('bf')),
  now(),
  '{"provider": "email", "providers": ["email"], "role": "user"}'::jsonb,
  '{"full_name": "Regular User"}'::jsonb,
  now(), now(), '', '', '', ''
)
ON CONFLICT (email) DO NOTHING;

-- Insert identity records (required by Supabase Auth for login)
INSERT INTO auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
SELECT
  u.id, u.id, u.id,
  jsonb_build_object('sub', u.id::text, 'email', u.email, 'email_verified', true),
  'email', now(), now(), now()
FROM auth.users u
WHERE u.email IN ('admin@gmail.com', 'user@gmail.com')
  AND NOT EXISTS (
    SELECT 1 FROM auth.identities i WHERE i.user_id = u.id AND i.provider = 'email'
  );
