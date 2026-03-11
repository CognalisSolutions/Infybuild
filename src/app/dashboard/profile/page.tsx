'use client'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useStore } from '@/store/useStore'

const indianStates = ['Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Delhi','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal']

export default function ProfilePage() {
  const { token } = useStore()
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', gstin: '', address: '', city: '', state: 'Telangana', pincode: '' })
  const [pw, setPw] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    async function fetchProfile() {
      if (!token) return
      try {
        const res = await fetch('/api/auth/me', { headers: { 'Authorization': `Bearer ${token}` } })
        const data = await res.json()
        if (data.success && data.user) {
          setForm({ name: data.user.name || '', email: data.user.email || '', phone: data.user.phone || '', company: data.user.company || '', gstin: data.user.gstin || '', address: data.user.address || '', city: data.user.city || '', state: data.user.state || 'Telangana', pincode: data.user.pincode || '' })
        }
      } catch (e) { console.error(e) }
      setLoading(false)
    }
    fetchProfile()
  }, [token])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    const body: Record<string, string> = { ...form }
    if (pw.newPassword) {
      if (pw.newPassword !== pw.confirmPassword) { toast.error('Passwords do not match'); setSaving(false); return }
      if (pw.newPassword.length < 8) { toast.error('Password must be at least 8 characters'); setSaving(false); return }
      body.currentPassword = pw.currentPassword
      body.newPassword = pw.newPassword
    }
    try {
      const res = await fetch('/api/auth/profile', { method: 'PATCH', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify(body) })
      const data = await res.json()
      if (data.success) { toast.success('Profile updated!'); setPw({ currentPassword: '', newPassword: '', confirmPassword: '' }) }
      else toast.error(data.error || 'Failed to update')
    } catch { toast.error('Something went wrong') }
    setSaving(false)
  }

  if (loading) return <div className="space-y-4">{[1,2,3].map(i => <div key={i} className="shimmer h-16 rounded-xl" />)}</div>

  return (
    <div>
      <h1 className="text-2xl font-bold text-text-dark mb-6">My Profile</h1>
      <form onSubmit={handleSave} className="space-y-6 max-w-2xl">
        <div className="bg-white rounded-xl border border-border-light p-6">
          <h3 className="font-bold text-text-dark mb-4">Personal Information</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium mb-1">Full Name</label><input type="text" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm" /></div>
            <div><label className="block text-sm font-medium mb-1">Email</label><input type="email" value={form.email} readOnly className="w-full px-3 py-2.5 rounded-lg border border-border-light bg-gray-50 text-sm text-text-muted" /></div>
            <div><label className="block text-sm font-medium mb-1">Phone</label><input type="tel" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm" /></div>
            <div><label className="block text-sm font-medium mb-1">Company</label><input type="text" value={form.company} onChange={(e) => setForm({...form, company: e.target.value})} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm" /></div>
            <div><label className="block text-sm font-medium mb-1">GSTIN</label><input type="text" value={form.gstin} onChange={(e) => setForm({...form, gstin: e.target.value.toUpperCase()})} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm" /></div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-border-light p-6">
          <h3 className="font-bold text-text-dark mb-4">Address</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2"><label className="block text-sm font-medium mb-1">Address</label><input type="text" value={form.address} onChange={(e) => setForm({...form, address: e.target.value})} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm" /></div>
            <div><label className="block text-sm font-medium mb-1">City</label><input type="text" value={form.city} onChange={(e) => setForm({...form, city: e.target.value})} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm" /></div>
            <div><label className="block text-sm font-medium mb-1">State</label><select value={form.state} onChange={(e) => setForm({...form, state: e.target.value})} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm bg-white">{indianStates.map((s) => <option key={s}>{s}</option>)}</select></div>
            <div><label className="block text-sm font-medium mb-1">Pincode</label><input type="text" value={form.pincode} onChange={(e) => setForm({...form, pincode: e.target.value})} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm" /></div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-border-light p-6">
          <h3 className="font-bold text-text-dark mb-4">Change Password</h3>
          <div className="grid sm:grid-cols-3 gap-4">
            <div><label className="block text-sm font-medium mb-1">Current Password</label><input type="password" value={pw.currentPassword} onChange={(e) => setPw({...pw, currentPassword: e.target.value})} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm" /></div>
            <div><label className="block text-sm font-medium mb-1">New Password</label><input type="password" value={pw.newPassword} onChange={(e) => setPw({...pw, newPassword: e.target.value})} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm" /></div>
            <div><label className="block text-sm font-medium mb-1">Confirm Password</label><input type="password" value={pw.confirmPassword} onChange={(e) => setPw({...pw, confirmPassword: e.target.value})} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm" /></div>
          </div>
        </div>
        <button type="submit" disabled={saving} className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3 rounded-lg transition-colors disabled:opacity-50">
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  )
}
