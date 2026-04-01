import { NavLink, useNavigate } from 'react-router-dom'
import { Wrench, ClipboardList, LayoutDashboard, LogOut, User } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import toast from 'react-hot-toast'

export function Header() {
  const { user, isAdmin, signOut, role } = useAuth()
  const navigate = useNavigate()

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-primary-600 text-white shadow-sm'
        : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800'
    }`

  const handleLogout = async () => {
    await signOut()
    toast.success('Logged out')
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600 text-white">
            <Wrench size={18} />
          </div>
          <h1 className="text-lg font-bold text-gray-900 dark:text-white">
            Maintenance<span className="hidden sm:inline"> Logger</span>
          </h1>
        </div>

        <nav className="flex items-center gap-2">
          <NavLink to="/submit" className={linkClass}>
            <ClipboardList size={16} />
            <span className="hidden sm:inline">Submit Issue</span>
          </NavLink>

          <NavLink to="/dashboard" className={linkClass}>
            <LayoutDashboard size={16} />
            <span className="hidden sm:inline">Dashboard</span>
          </NavLink>

          {user && (
            <div className="ml-1 flex items-center gap-2 border-l border-gray-200 pl-3 dark:border-gray-700">
              <div className="hidden items-center gap-1.5 sm:flex">
                <User size={14} className="text-gray-400" />
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {user.email}
                </span>
                <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold uppercase ${
                  isAdmin
                    ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                    : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                }`}>
                  {role}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600 dark:text-gray-400 dark:hover:bg-red-900/20 dark:hover:text-red-400"
                title="Sign out"
              >
                <LogOut size={16} />
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}
