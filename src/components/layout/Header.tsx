'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useStore } from '@/store/useStore'

const services = [
  { name: 'CNC Machining', href: '/services/cnc-machining', desc: 'Precision turning, milling & drilling' },
  { name: '3D Printing', href: '/services/3d-printing', desc: 'MJF, SLS, FDM, SLA, DMLS technologies' },
  { name: 'Sheet Metal', href: '/services/sheet-metal', desc: 'Laser cutting, bending, welding' },
  { name: 'Injection Moulding', href: '/services/injection-moulding', desc: 'High-volume plastic parts' },
  { name: 'Die Casting', href: '/services/die-casting', desc: 'Aluminium & zinc alloy casting' },
  { name: 'Vacuum Casting', href: '/services/vacuum-casting', desc: 'Low-volume urethane parts' },
  { name: 'Compression Moulding', href: '/services/compression-moulding', desc: 'Rubber & thermoset parts' },
]

const industries = [
  'Aerospace & Defence', 'Automotive', 'Consumer Goods', 'Education',
  'Electronics', 'Energy', 'Engineering', 'Machine Building', 'Medical', 'Robotics',
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [industriesOpen, setIndustriesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { isAuthenticated, user, logout, loadAuth } = useStore()
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    loadAuth()
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [loadAuth])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false)
        setIndustriesOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <>
      {/* Top Bar */}
      <div className="bg-secondary text-white text-sm py-1.5 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span>+91 40 1234 5678</span>
            <span>info@infybuild.in</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Mon-Sat: 9 AM - 6 PM IST</span>
            {!isAuthenticated ? (
              <div className="flex gap-3">
                <Link href="/partner/login" className="hover:text-primary transition-colors">Partner Login</Link>
              </div>
            ) : (
              <span>Welcome, {user?.name}</span>
            )}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? 'shadow-lg' : 'shadow-sm'}`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16" ref={dropdownRef}>
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">IB</span>
              </div>
              <div>
                <span className="text-xl font-bold text-secondary">Infy</span>
                <span className="text-xl font-bold text-primary">Build</span>
                <div className="text-[10px] text-text-muted -mt-1 leading-none">Manufacturing on Demand</div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {/* Services Dropdown */}
              <div className="relative">
                <button
                  onClick={() => { setServicesOpen(!servicesOpen); setIndustriesOpen(false) }}
                  className="px-3 py-2 text-sm font-medium text-text-body hover:text-primary transition-colors flex items-center gap-1"
                >
                  Services
                  <svg className={`w-4 h-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </button>
                {servicesOpen && (
                  <div className="absolute top-full left-0 mt-1 w-80 bg-white rounded-xl shadow-2xl border border-border-light p-4 animate-fade-in z-50">
                    <div className="grid gap-1">
                      {services.map((s) => (
                        <Link key={s.name} href={s.href} onClick={() => setServicesOpen(false)}
                          className="flex flex-col px-3 py-2.5 rounded-lg hover:bg-primary-50 transition-colors group">
                          <span className="text-sm font-semibold text-text-dark group-hover:text-primary">{s.name}</span>
                          <span className="text-xs text-text-muted">{s.desc}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Industries Dropdown */}
              <div className="relative">
                <button
                  onClick={() => { setIndustriesOpen(!industriesOpen); setServicesOpen(false) }}
                  className="px-3 py-2 text-sm font-medium text-text-body hover:text-primary transition-colors flex items-center gap-1"
                >
                  Industries
                  <svg className={`w-4 h-4 transition-transform ${industriesOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </button>
                {industriesOpen && (
                  <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-2xl border border-border-light p-3 animate-fade-in z-50">
                    {industries.map((ind) => (
                      <Link key={ind} href="/industries" onClick={() => setIndustriesOpen(false)}
                        className="block px-3 py-2 text-sm rounded-lg hover:bg-primary-50 hover:text-primary transition-colors">
                        {ind}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/how-it-works" className="px-3 py-2 text-sm font-medium text-text-body hover:text-primary transition-colors">How It Works</Link>
              <Link href="/materials" className="px-3 py-2 text-sm font-medium text-text-body hover:text-primary transition-colors">Materials</Link>
              <Link href="/about" className="px-3 py-2 text-sm font-medium text-text-body hover:text-primary transition-colors">About</Link>
              <Link href="/contact" className="px-3 py-2 text-sm font-medium text-text-body hover:text-primary transition-colors">Contact</Link>
            </nav>

            {/* Right Actions */}
            <div className="hidden lg:flex items-center gap-3">
              {isAuthenticated ? (
                <div className="flex items-center gap-3">
                  <Link href={user?.role === 'PARTNER' ? '/partner/dashboard' : '/dashboard'}
                    className="text-sm font-medium text-text-body hover:text-primary transition-colors">
                    Dashboard
                  </Link>
                  <button onClick={logout} className="text-sm text-text-muted hover:text-red-500 transition-colors">Logout</button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link href="/login" className="text-sm font-medium text-text-body hover:text-primary transition-colors px-3 py-2">Login</Link>
                  <Link href="/register" className="text-sm font-medium text-primary border border-primary rounded-lg px-3 py-1.5 hover:bg-primary-50 transition-colors">Register</Link>
                </div>
              )}
              <Link href="/quote"
                className="bg-primary text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-primary-dark transition-colors shadow-primary">
                Get a Quote
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100">
              {mobileOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-border-light animate-slide-up">
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
              <div className="font-semibold text-xs text-text-muted uppercase tracking-wider mb-2">Services</div>
              {services.map((s) => (
                <Link key={s.name} href={s.href} onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2 text-sm rounded-lg hover:bg-primary-50">{s.name}</Link>
              ))}
              <div className="border-t border-border-light my-3" />
              <Link href="/how-it-works" onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-sm font-medium">How It Works</Link>
              <Link href="/materials" onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-sm font-medium">Materials</Link>
              <Link href="/industries" onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-sm font-medium">Industries</Link>
              <Link href="/about" onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-sm font-medium">About</Link>
              <Link href="/contact" onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-sm font-medium">Contact</Link>
              <div className="border-t border-border-light my-3" />
              {!isAuthenticated ? (
                <div className="flex flex-col gap-2">
                  <Link href="/login" onClick={() => setMobileOpen(false)} className="block text-center py-2.5 border border-primary text-primary rounded-lg font-medium">Login</Link>
                  <Link href="/register" onClick={() => setMobileOpen(false)} className="block text-center py-2.5 border border-border-light rounded-lg font-medium">Register</Link>
                  <Link href="/partner/login" onClick={() => setMobileOpen(false)} className="block text-center py-2.5 text-sm text-accent font-medium">Partner Login</Link>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="block text-center py-2.5 border border-primary text-primary rounded-lg font-medium">Dashboard</Link>
                  <button onClick={() => { logout(); setMobileOpen(false) }} className="py-2.5 text-sm text-red-500 font-medium">Logout</button>
                </div>
              )}
              <Link href="/quote" onClick={() => setMobileOpen(false)}
                className="block text-center bg-primary text-white py-3 rounded-lg font-semibold mt-2">
                Get a Quote
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  )
}
