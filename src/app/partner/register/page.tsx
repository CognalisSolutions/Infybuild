'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { useStore } from '@/store/useStore'

const capabilityOptions = ['CNC Machining', '3D Printing', 'Sheet Metal', 'Injection Moulding', 'Die Casting', 'Vacuum Casting', 'Compression Moulding']
const materialOptions = ['Metals', 'Plastics', 'Composites', 'Ceramics', 'Rubber', 'Elastomers']
const certOptions = ['ISO 9001', 'ISO 14001', 'IATF 16949', 'AS9100', 'ISO 13485', 'NABL']
const indianStates = ['Andhra Pradesh','Assam','Bihar','Chhattisgarh','Delhi','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal']

export default function PartnerRegisterPage() {
  const router = useRouter()
  const { setUser } = useStore()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '', email: '', phone: '', password: '', confirmPassword: '',
    companyName: '', gstin: '', address: '', city: '', state: 'Telangana', pincode: '',
    description: '', yearsExperience: '', numberOfMachines: '', factoryArea: '',
  })
  const [capabilities, setCapabilities] = useState<string[]>([])
  const [materials, setMaterials] = useState<string[]>([])
  const [certifications, setCertifications] = useState<string[]>([])
  const [agreed, setAgreed] = useState(false)

  const update = (f: string, v: string) => setForm({ ...form, [f]: v })
  const toggleArray = (arr: string[], setArr: (v: string[]) => void, val: string) => {
    setArr(arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val])
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (form.password !== form.confirmPassword) { toast.error('Passwords do not match'); return }
    if (form.password.length < 8) { toast.error('Password min 8 characters'); return }
    if (!form.companyName) { toast.error('Company name is required'); return }
    if (!form.gstin) { toast.error('GSTIN is required for partners'); return }
    if (capabilities.length === 0) { toast.error('Select at least one capability'); return }
    if (!agreed) { toast.error('Please accept the terms'); return }

    setLoading(true)
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, role: 'PARTNER', capabilities, materials, certifications }),
      })
      const data = await res.json()
      if (data.success) {
        setUser(data.user, data.token)
        toast.success('Partner account created!')
        router.push('/partner/dashboard')
      } else { toast.error(data.error || 'Registration failed') }
    } catch { toast.error('Something went wrong') }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-bg-light py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center"><span className="text-white font-bold">IB</span></div>
            <span className="text-2xl font-bold">InfyBuild <span className="text-accent">Partner</span></span>
          </div>
          <h1 className="text-3xl font-bold text-text-dark mb-2">Register Your Manufacturing Workshop</h1>
          <p className="text-text-muted">Join 2,000+ manufacturers across India and start receiving orders</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-border-light p-8 space-y-8">
          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-text-dark mb-4 pb-2 border-b border-border-light">Contact Information</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label className="block text-sm font-medium mb-1">Contact Person *</label><input type="text" required value={form.name} onChange={(e) => update('name', e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-accent text-sm" placeholder="Full name" /></div>
              <div><label className="block text-sm font-medium mb-1">Email *</label><input type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-accent text-sm" placeholder="partner@company.com" /></div>
              <div><label className="block text-sm font-medium mb-1">Phone *</label><input type="tel" required value={form.phone} onChange={(e) => update('phone', e.target.value.replace(/\D/g,'').slice(0,10))} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-accent text-sm" placeholder="9876543210" /></div>
              <div><label className="block text-sm font-medium mb-1">Company Name *</label><input type="text" required value={form.companyName} onChange={(e) => update('companyName', e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-accent text-sm" placeholder="Your company" /></div>
              <div><label className="block text-sm font-medium mb-1">Password *</label><input type="password" required value={form.password} onChange={(e) => update('password', e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-accent text-sm" placeholder="Min 8 characters" /></div>
              <div><label className="block text-sm font-medium mb-1">Confirm Password *</label><input type="password" required value={form.confirmPassword} onChange={(e) => update('confirmPassword', e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-accent text-sm" placeholder="Re-enter" /></div>
            </div>
          </div>

          {/* Capabilities */}
          <div>
            <h3 className="text-lg font-bold text-text-dark mb-4 pb-2 border-b border-border-light">Manufacturing Capabilities *</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {capabilityOptions.map((c) => (
                <label key={c} className={`flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-all text-sm ${capabilities.includes(c) ? 'border-accent bg-accent-50 text-accent-dark' : 'border-border-light hover:border-accent/50'}`}>
                  <input type="checkbox" checked={capabilities.includes(c)} onChange={() => toggleArray(capabilities, setCapabilities, c)} className="sr-only" />
                  <div className={`w-4 h-4 rounded border flex items-center justify-center ${capabilities.includes(c) ? 'bg-accent border-accent text-white' : 'border-border-default'}`}>
                    {capabilities.includes(c) && <span className="text-xs">✓</span>}
                  </div>
                  {c}
                </label>
              ))}
            </div>
          </div>

          {/* Materials */}
          <div>
            <h3 className="text-lg font-bold text-text-dark mb-4 pb-2 border-b border-border-light">Materials Handled</h3>
            <div className="flex flex-wrap gap-3">
              {materialOptions.map((m) => (
                <label key={m} className={`flex items-center gap-2 px-4 py-2 rounded-full border cursor-pointer transition-all text-sm ${materials.includes(m) ? 'border-accent bg-accent-50 text-accent-dark' : 'border-border-light hover:border-accent/50'}`}>
                  <input type="checkbox" checked={materials.includes(m)} onChange={() => toggleArray(materials, setMaterials, m)} className="sr-only" />
                  {m}
                </label>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-lg font-bold text-text-dark mb-4 pb-2 border-b border-border-light">Certifications</h3>
            <div className="flex flex-wrap gap-3">
              {certOptions.map((c) => (
                <label key={c} className={`flex items-center gap-2 px-4 py-2 rounded-full border cursor-pointer transition-all text-sm ${certifications.includes(c) ? 'border-accent bg-accent-50 text-accent-dark' : 'border-border-light hover:border-accent/50'}`}>
                  <input type="checkbox" checked={certifications.includes(c)} onChange={() => toggleArray(certifications, setCertifications, c)} className="sr-only" />
                  {c}
                </label>
              ))}
            </div>
          </div>

          {/* Location */}
          <div>
            <h3 className="text-lg font-bold text-text-dark mb-4 pb-2 border-b border-border-light">Location & Details</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2"><label className="block text-sm font-medium mb-1">GSTIN *</label><input type="text" required value={form.gstin} onChange={(e) => update('gstin', e.target.value.toUpperCase())} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-accent text-sm" placeholder="22AAAAA0000A1Z5" /></div>
              <div className="sm:col-span-2"><label className="block text-sm font-medium mb-1">Factory Address</label><input type="text" value={form.address} onChange={(e) => update('address', e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-accent text-sm" /></div>
              <div><label className="block text-sm font-medium mb-1">City</label><input type="text" value={form.city} onChange={(e) => update('city', e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-accent text-sm" /></div>
              <div><label className="block text-sm font-medium mb-1">State</label><select value={form.state} onChange={(e) => update('state', e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-accent text-sm bg-white">{indianStates.map((s) => <option key={s}>{s}</option>)}</select></div>
              <div><label className="block text-sm font-medium mb-1">Pincode</label><input type="text" value={form.pincode} onChange={(e) => update('pincode', e.target.value.replace(/\D/g,'').slice(0,6))} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-accent text-sm" /></div>
              <div><label className="block text-sm font-medium mb-1">Years of Experience</label><input type="number" value={form.yearsExperience} onChange={(e) => update('yearsExperience', e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-accent text-sm" /></div>
              <div><label className="block text-sm font-medium mb-1">Number of Machines</label><input type="number" value={form.numberOfMachines} onChange={(e) => update('numberOfMachines', e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-accent text-sm" /></div>
              <div><label className="block text-sm font-medium mb-1">Factory Area (sq ft)</label><input type="text" value={form.factoryArea} onChange={(e) => update('factoryArea', e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-accent text-sm" /></div>
            </div>
            <div className="mt-4"><label className="block text-sm font-medium mb-1">Company Description</label><textarea value={form.description} onChange={(e) => update('description', e.target.value)} rows={3} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-accent text-sm" placeholder="Describe your manufacturing capabilities..." /></div>
          </div>

          <label className="flex items-start gap-2 cursor-pointer">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="w-4 h-4 mt-0.5 rounded" />
            <span className="text-xs text-text-muted">I agree to InfyBuild&apos;s Partner Terms and Privacy Policy</span>
          </label>

          <button type="submit" disabled={loading} className="w-full bg-accent hover:bg-accent-dark text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50 text-lg">
            {loading ? 'Creating Partner Account...' : 'Register as Manufacturing Partner'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-text-muted">Already a partner? <Link href="/partner/login" className="text-accent font-semibold">Sign In</Link></p>
      </div>
    </div>
  )
}
