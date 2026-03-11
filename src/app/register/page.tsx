'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { useStore } from '@/store/useStore'

const indianStates = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat',
  'Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh',
  'Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab',
  'Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh',
  'Uttarakhand','West Bengal','Delhi','Jammu & Kashmir','Ladakh',
]

export default function RegisterPage() {
  const router = useRouter()
  const { setUser } = useStore()
  const [form, setForm] = useState({
    name: '', email: '', phone: '', password: '', confirmPassword: '',
    company: '', gstin: '', address: '', city: '', state: 'Telangana', pincode: '',
  })
  const [loading, setLoading] = useState(false)
  const [agreed, setAgreed] = useState(false)

  const update = (field: string, value: string) => setForm({ ...form, [field]: value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (form.password !== form.confirmPassword) { toast.error('Passwords do not match'); return }
    if (form.password.length < 8) { toast.error('Password must be at least 8 characters'); return }
    if (form.phone && form.phone.length !== 10) { toast.error('Phone must be 10 digits'); return }
    if (form.pincode && form.pincode.length !== 6) { toast.error('Pincode must be 6 digits'); return }
    if (!agreed) { toast.error('Please accept the terms'); return }

    setLoading(true)
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, role: 'CUSTOMER' }),
      })
      const data = await res.json()
      if (data.success) {
        setUser(data.user, data.token)
        toast.success('Account created successfully!')
        router.push('/dashboard')
      } else {
        toast.error(data.error || 'Registration failed')
      }
    } catch { toast.error('Something went wrong') }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-2/5 gradient-hero text-white flex-col justify-center p-12 relative">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(255,107,0,0.4) 0%, transparent 50%)' }} />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center"><span className="text-white font-bold text-lg">IB</span></div>
            <span className="text-2xl font-bold">InfyBuild</span>
          </div>
          <h1 className="text-3xl font-bold mb-4">Start Manufacturing Today</h1>
          <p className="text-gray-300 mb-8">Create your account to get instant quotes, order parts online, and track deliveries in real-time.</p>
          <div className="space-y-3 text-sm">
            {['Upload CAD files & get instant pricing', 'Choose from 16+ processes & 100+ materials', 'Track orders in real-time', 'ISO 9001:2015 certified quality', 'Support across 28 states'].map((f) => (
              <div key={f} className="flex items-center gap-2"><span className="text-accent-light">✓</span><span className="text-gray-300">{f}</span></div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 bg-bg-light overflow-y-auto">
        <div className="w-full max-w-lg py-8">
          <h2 className="text-2xl font-bold text-text-dark mb-1">Create your account</h2>
          <p className="text-text-muted mb-6 text-sm">Fill in your details to get started with InfyBuild</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-dark mb-1">Full Name *</label>
                <input type="text" required value={form.name} onChange={(e) => update('name', e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-dark mb-1">Email *</label>
                <input type="email" required value={form.email} onChange={(e) => update('email', e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm" placeholder="you@company.com" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-dark mb-1">Phone Number</label>
              <div className="flex">
                <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-border-light bg-gray-50 text-sm text-text-muted">+91</span>
                <input type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
                  className="flex-1 px-3 py-2.5 rounded-r-lg border border-border-light focus:outline-none focus:border-primary text-sm" placeholder="9876543210" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-dark mb-1">Password *</label>
                <input type="password" required value={form.password} onChange={(e) => update('password', e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm" placeholder="Min 8 characters" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-dark mb-1">Confirm Password *</label>
                <input type="password" required value={form.confirmPassword} onChange={(e) => update('confirmPassword', e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm" placeholder="Re-enter password" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-dark mb-1">Company Name</label>
                <input type="text" value={form.company} onChange={(e) => update('company', e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm" placeholder="Your company" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-dark mb-1">GSTIN (Optional)</label>
                <input type="text" value={form.gstin} onChange={(e) => update('gstin', e.target.value.toUpperCase())}
                  className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm" placeholder="22AAAAA0000A1Z5" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-dark mb-1">Address</label>
              <input type="text" value={form.address} onChange={(e) => update('address', e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm" placeholder="Street address" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-dark mb-1">City</label>
                <input type="text" value={form.city} onChange={(e) => update('city', e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm" placeholder="Hyderabad" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-dark mb-1">State</label>
                <select value={form.state} onChange={(e) => update('state', e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm bg-white">
                  {indianStates.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-dark mb-1">Pincode</label>
                <input type="text" value={form.pincode} onChange={(e) => update('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm" placeholder="500081" />
              </div>
            </div>

            <label className="flex items-start gap-2 cursor-pointer">
              <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)}
                className="w-4 h-4 mt-0.5 rounded border-border-default text-primary" />
              <span className="text-xs text-text-muted">I agree to InfyBuild&apos;s Terms of Service and Privacy Policy</span>
            </label>

            <button type="submit" disabled={loading}
              className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50">
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p className="mt-4 text-center text-sm text-text-muted">
            Already have an account? <Link href="/login" className="text-primary font-semibold">Sign In</Link>
          </p>
          <div className="mt-3 text-center">
            <Link href="/partner/register" className="text-sm text-accent font-medium">Register as Manufacturing Partner →</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
