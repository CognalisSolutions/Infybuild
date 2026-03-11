'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useStore } from '@/store/useStore'

const sidebarLinks = [
  { name: 'Overview', href: '/dashboard', icon: '📊' },
  { name: 'My Quotes', href: '/dashboard/quotes', icon: '📋' },
  { name: 'My Orders', href: '/dashboard/orders', icon: '📦' },
  { name: 'Profile', href: '/dashboard/profile', icon: '👤' },
  { name: 'Get Quote', href: '/quote', icon: '➕' },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const { isAuthenticated, user, logout, loadAuth } = useStore()
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    loadAuth()
    setLoaded(true)
  }, [loadAuth])

  useEffect(() => {
    if (loaded && !isAuthenticated) router.push('/login')
  }, [loaded, isAuthenticated, router])

  if (!loaded || !isAuthenticated) {
    return <div className="min-h-screen flex items-center justify-center"><div className="shimmer w-32 h-8 rounded-lg" /></div>
  }

  return (
    <div className="min-h-screen bg-bg-light flex">
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 bg-white border-r border-border-light flex-col">
        <div className="p-6 border-b border-border-light">
          <p className="font-semibold text-text-dark">{user?.name}</p>
          <p className="text-xs text-text-muted">{user?.email}</p>
          <p className="text-xs text-primary font-medium mt-1">{user?.company || 'Personal Account'}</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {sidebarLinks.map((link) => (
            <Link key={link.href} href={link.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${pathname === link.href ? 'bg-primary-50 text-primary' : 'text-text-body hover:bg-bg-light'}`}>
              <span>{link.icon}</span>{link.name}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-border-light">
          <button onClick={() => { logout(); router.push('/') }}
            className="flex items-center gap-2 text-sm text-red-500 hover:text-red-700 font-medium w-full px-3 py-2">
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-border-light z-40">
        <div className="flex justify-around py-2">
          {sidebarLinks.slice(0, 4).map((link) => (
            <Link key={link.href} href={link.href}
              className={`flex flex-col items-center text-xs py-1 ${pathname === link.href ? 'text-primary' : 'text-text-muted'}`}>
              <span className="text-lg">{link.icon}</span>{link.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8 pb-24 md:pb-8 overflow-auto">{children}</main>
    </div>
  )
}
