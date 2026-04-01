/**
 * Creates demo auth users via Supabase Admin API.
 *
 * Usage:
 *   node setup-users.mjs <SUPABASE_URL> <SERVICE_ROLE_KEY>
 *
 * Get your service role key from:
 *   Supabase Dashboard → Settings → API → service_role (secret)
 */

const SUPABASE_URL = process.argv[2]
const SERVICE_ROLE_KEY = process.argv[3]

if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
  console.error('Usage: node setup-users.mjs <SUPABASE_URL> <SERVICE_ROLE_KEY>')
  process.exit(1)
}

const users = [
  {
    email: 'admin@gmail.com',
    password: 'admin@123',
    app_metadata: { role: 'admin' },
    user_metadata: { full_name: 'Admin User' },
  },
  {
    email: 'user@gmail.com',
    password: 'user@123',
    app_metadata: { role: 'user' },
    user_metadata: { full_name: 'Regular User' },
  },
]

async function createUser(user) {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/admin/users`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${SERVICE_ROLE_KEY}`,
      'apikey': SERVICE_ROLE_KEY,
    },
    body: JSON.stringify({
      email: user.email,
      password: user.password,
      email_confirm: true,
      app_metadata: user.app_metadata,
      user_metadata: user.user_metadata,
    }),
  })

  const data = await res.json()

  if (!res.ok) {
    // If user already exists, try to update their role
    if (data.msg?.includes('already') || data.message?.includes('already')) {
      console.log(`  ↳ ${user.email} already exists, updating role...`)
      return updateUserRole(user)
    }
    console.error(`  ✗ Failed to create ${user.email}:`, data.message || data.msg)
    return false
  }

  console.log(`  ✓ Created ${user.email} with role: ${user.app_metadata.role}`)
  return true
}

async function updateUserRole(user) {
  // First get user by email
  const listRes = await fetch(`${SUPABASE_URL}/auth/v1/admin/users?page=1&per_page=50`, {
    headers: {
      'Authorization': `Bearer ${SERVICE_ROLE_KEY}`,
      'apikey': SERVICE_ROLE_KEY,
    },
  })
  const listData = await listRes.json()
  const existing = listData.users?.find((u) => u.email === user.email)

  if (!existing) {
    console.error(`  ✗ Could not find ${user.email} to update`)
    return false
  }

  const updateRes = await fetch(`${SUPABASE_URL}/auth/v1/admin/users/${existing.id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${SERVICE_ROLE_KEY}`,
      'apikey': SERVICE_ROLE_KEY,
    },
    body: JSON.stringify({
      app_metadata: user.app_metadata,
      user_metadata: user.user_metadata,
    }),
  })

  if (!updateRes.ok) {
    const err = await updateRes.json()
    console.error(`  ✗ Failed to update ${user.email}:`, err.message || err.msg)
    return false
  }

  console.log(`  ✓ Updated ${user.email} with role: ${user.app_metadata.role}`)
  return true
}

async function main() {
  console.log('Setting up demo users...\n')
  for (const user of users) {
    await createUser(user)
  }
  console.log('\nDone! You can now log in with:')
  console.log('  Admin: admin@gmail.com / admin@123')
  console.log('  User:  user@gmail.com / user@123')
}

main()
