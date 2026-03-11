'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { useStore } from '@/store/useStore'

export default function LoginPage() {
  const router = useRouter()
  const { setUser } = useStore()
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (data.success) {
        setUser(data.user, data.token)
        toast.success('Login successful!')
        router.push('/dashboard')
      } else {
        toast.error(data.error || 'Login failed')
      }
    } catch { toast.error('Something went wrong') }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 gradient-hero text-white flex-col justify-center p-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(255,107,0,0.4) 0%, transparent 50%)' }} />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">IB</span>
            </div>
            <div>
              <span className="text-2xl font-bold">InfyBuild</span>
              <div className="text-xs text-gray-400">Manufacturing on Demand</div>
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-6">Welcome Back!</h1>
          <p className="text-lg text-gray-300 mb-10">Access your dashboard, track orders, and get instant quotes for your manufacturing needs.</p>
          <div className="space-y-4">
            {[
              { val: '25,000+', label: 'Engineers trust us' },
              { val: '2,000+', label: 'Manufacturing partners' },
              { val: '50M+', label: 'Parts delivered' },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-primary font-bold text-sm">{s.val.slice(0, 3)}</div>
                <div>
                  <div className="font-semibold">{s.val}</div>
                  <div className="text-sm text-gray-400">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-bg-light">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">IB</span>
            </div>
            <span className="text-xl font-bold text-secondary">Infy<span className="text-primary">Build</span></span>
          </div>

          <h2 className="text-2xl font-bold text-text-dark mb-2">Sign in to your account</h2>
          <p className="text-text-muted mb-8">Enter your credentials to access your dashboard</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-text-dark mb-1.5">Email Address</label>
              <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-border-light focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                placeholder="you@company.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-dark mb-1.5">Password</label>
              <input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-border-light focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                placeholder="Enter your password" />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-border-default text-primary focus:ring-primary" />
                <span className="text-sm text-text-muted">Remember me</span>
              </label>
              <button type="button" className="text-sm text-primary hover:text-primary-dark font-medium">Forgot password?</button>
            </div>

            <button type="submit" disabled={loading}
              className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50 shadow-primary">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-text-muted">
              Don&apos;t have an account?{' '}
              <Link href="/register" className="text-primary font-semibold hover:text-primary-dark">Create Account</Link>
            </p>
          </div>

          <div className="mt-4 pt-4 border-t border-border-light text-center">
            <Link href="/partner/login" className="text-sm text-accent font-medium hover:text-accent-dark">
              Sign in as Manufacturing Partner →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
