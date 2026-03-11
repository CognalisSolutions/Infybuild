'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { useStore } from '@/store/useStore'

export default function PartnerLoginPage() {
  const router = useRouter()
  const { setUser } = useStore()
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/auth/partner-login', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (data.success) {
        setUser(data.user, data.token)
        toast.success('Welcome back, partner!')
        router.push('/partner/dashboard')
      } else {
        toast.error(data.error || 'Login failed')
      }
    } catch { toast.error('Something went wrong') }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-green-900 via-green-800 to-emerald-900 text-white flex-col justify-center p-16 relative">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center"><span className="text-white font-bold text-xl">IB</span></div>
            <div><span className="text-2xl font-bold">InfyBuild</span><div className="text-xs text-green-300">Partner Portal</div></div>
          </div>
          <h1 className="text-4xl font-bold mb-6">Partner Portal</h1>
          <p className="text-lg text-green-200 mb-10">Join India&apos;s largest manufacturing network. Receive orders, grow your business, and earn more.</p>
          <div className="space-y-4">
            <h3 className="font-semibold text-lg mb-3">Why partner with InfyBuild?</h3>
            {['Access to 25,000+ customers nationwide', 'Consistent order flow & reliable payments', 'No marketing costs - we bring customers to you', 'Free quality improvement support', 'Digital tools to manage your workshop', 'Pan-India logistics support'].map((b) => (
              <div key={b} className="flex items-center gap-2 text-sm"><span className="text-green-400">✓</span><span className="text-green-100">{b}</span></div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8 bg-bg-light">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-9 h-9 bg-accent rounded-lg flex items-center justify-center"><span className="text-white font-bold">IB</span></div>
            <span className="text-xl font-bold">InfyBuild <span className="text-accent">Partner</span></span>
          </div>

          <h2 className="text-2xl font-bold text-text-dark mb-2">Partner Sign In</h2>
          <p className="text-text-muted mb-8">Access your partner dashboard to manage jobs and earnings</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-text-dark mb-1.5">Email Address</label>
              <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-border-light focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 text-sm" placeholder="partner@company.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-dark mb-1.5">Password</label>
              <input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-border-light focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 text-sm" placeholder="Enter your password" />
            </div>
            <button type="submit" disabled={loading}
              className="w-full bg-accent hover:bg-accent-dark text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50">
              {loading ? 'Signing in...' : 'Sign In to Partner Portal'}
            </button>
          </form>

          <div className="mt-6 text-center space-y-3">
            <p className="text-sm text-text-muted">Not a partner yet? <Link href="/partner/register" className="text-accent font-semibold">Register your workshop →</Link></p>
            <div className="border-t border-border-light pt-3">
              <Link href="/login" className="text-sm text-primary font-medium">← Back to Customer Login</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
