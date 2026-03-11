'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useStore } from '@/store/useStore'

const mockJobs = [
  { id: '1', part: 'Motor Housing', process: 'CNC Machining', material: 'Aluminium 6061', qty: 50, budget: 75000, deadline: '2024-04-15', location: 'Hyderabad' },
  { id: '2', part: 'Sensor Bracket', process: 'Sheet Metal', material: 'SS 304', qty: 200, budget: 45000, deadline: '2024-04-20', location: 'Bangalore' },
  { id: '3', part: 'Prototype Cap', process: '3D Printing', material: 'PA12 Nylon', qty: 10, budget: 8000, deadline: '2024-04-10', location: 'Mumbai' },
]

export default function PartnerDashboardPage() {
  const router = useRouter()
  const { isAuthenticated, user, token, loadAuth, logout } = useStore()
  const [loaded, setLoaded] = useState(false)
  const [partner, setPartner] = useState<any>(null)
  const [tab, setTab] = useState<'available' | 'active' | 'completed'>('available')

  useEffect(() => { loadAuth(); setLoaded(true) }, [loadAuth])
  useEffect(() => { if (loaded && !isAuthenticated) router.push('/partner/login') }, [loaded, isAuthenticated, router])

  useEffect(() => {
    async function fetchPartner() {
      if (!token) return
      try {
        const res = await fetch('/api/partners', { headers: { 'Authorization': `Bearer ${token}` } })
        const data = await res.json()
        if (data.success) setPartner(data.data)
      } catch (e) { console.error(e) }
    }
    if (token) fetchPartner()
  }, [token])

  if (!loaded || !isAuthenticated) return <div className="min-h-screen flex items-center justify-center"><div className="shimmer w-32 h-8 rounded-lg" /></div>

  return (
    <div className="min-h-screen bg-bg-light">
      {/* Partner Header */}
      <div className="bg-gradient-to-r from-green-800 to-emerald-900 text-white py-6">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center"><span className="text-2xl">🏭</span></div>
            <div>
              <h1 className="text-xl font-bold">{partner?.companyName || user?.company || 'Partner Dashboard'}</h1>
              <div className="flex items-center gap-2 text-sm text-green-200">
                <span className={`w-2 h-2 rounded-full ${partner?.isVerified ? 'bg-green-400' : 'bg-yellow-400'}`} />
                {partner?.isVerified ? 'Verified Partner' : 'Verification Pending'}
                {partner?.rating > 0 && <span>| ★ {partner.rating.toFixed(1)}</span>}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/" className="text-sm text-green-200 hover:text-white">Home</Link>
            <button onClick={() => { logout(); router.push('/') }} className="text-sm bg-white/10 px-4 py-2 rounded-lg hover:bg-white/20">Logout</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          {[
            { label: 'Available Jobs', val: mockJobs.length, icon: '📋', color: 'bg-blue-50 text-blue-600' },
            { label: 'Active Jobs', val: 0, icon: '⚙️', color: 'bg-purple-50 text-purple-600' },
            { label: 'Completed', val: partner?.totalOrders || 0, icon: '✅', color: 'bg-green-50 text-green-600' },
            { label: 'Total Earnings', val: '₹0', icon: '💰', color: 'bg-yellow-50 text-yellow-600' },
            { label: 'Rating', val: partner?.rating?.toFixed(1) || '—', icon: '⭐', color: 'bg-orange-50 text-orange-600' },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-border-light p-4">
              <span className={`text-xl w-8 h-8 rounded-lg flex items-center justify-center ${s.color} mb-2`}>{s.icon}</span>
              <p className="text-xl font-bold text-text-dark">{s.val}</p>
              <p className="text-xs text-text-muted">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {(['available', 'active', 'completed'] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${tab === t ? 'bg-accent text-white' : 'bg-white border border-border-light text-text-muted hover:border-accent'}`}>
              {t} Jobs
            </button>
          ))}
        </div>

        {/* Job Cards */}
        {tab === 'available' && (
          <div className="space-y-4">
            {mockJobs.map((job) => (
              <div key={job.id} className="bg-white rounded-xl border border-border-light p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-text-dark text-lg">{job.part}</h3>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <span className="bg-blue-50 text-blue-700 text-xs px-2.5 py-1 rounded-full font-medium">{job.process}</span>
                      <span className="bg-purple-50 text-purple-700 text-xs px-2.5 py-1 rounded-full font-medium">{job.material}</span>
                      <span className="bg-gray-100 text-gray-700 text-xs px-2.5 py-1 rounded-full font-medium">Qty: {job.qty}</span>
                      <span className="bg-gray-100 text-gray-700 text-xs px-2.5 py-1 rounded-full font-medium">📍 {job.location}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-accent">₹{job.budget.toLocaleString('en-IN')}</p>
                    <p className="text-xs text-text-muted">Deadline: {new Date(job.deadline).toLocaleDateString('en-IN')}</p>
                  </div>
                </div>
                <div className="flex gap-3 mt-4 pt-4 border-t border-border-light">
                  <button className="bg-accent text-white text-sm font-semibold px-5 py-2 rounded-lg hover:bg-accent-dark transition-colors">Accept Job</button>
                  <button className="border border-border-light text-text-muted text-sm font-medium px-5 py-2 rounded-lg hover:border-accent hover:text-accent transition-colors">View Details</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'active' && (
          <div className="bg-white rounded-2xl border border-border-light p-12 text-center">
            <div className="text-5xl mb-4">⚙️</div>
            <h3 className="text-lg font-bold text-text-dark mb-2">No active jobs</h3>
            <p className="text-text-muted">Accept available jobs to start working</p>
          </div>
        )}

        {tab === 'completed' && (
          <div className="bg-white rounded-2xl border border-border-light p-12 text-center">
            <div className="text-5xl mb-4">✅</div>
            <h3 className="text-lg font-bold text-text-dark mb-2">No completed jobs yet</h3>
            <p className="text-text-muted">Completed jobs will appear here</p>
          </div>
        )}

        {/* Capabilities Section */}
        {partner && (
          <div className="mt-8 bg-white rounded-xl border border-border-light p-6">
            <h3 className="font-bold text-text-dark mb-4">Your Capabilities</h3>
            <div className="flex flex-wrap gap-2">
              {partner.capabilities?.split(',').map((c: string) => (
                <span key={c} className="bg-accent-50 text-accent-dark text-sm px-3 py-1.5 rounded-full font-medium">{c.trim().replace(/_/g, ' ')}</span>
              ))}
            </div>
            {partner.certifications && (
              <div className="mt-4">
                <p className="text-sm font-medium text-text-muted mb-2">Certifications:</p>
                <div className="flex flex-wrap gap-2">
                  {partner.certifications.split(',').map((c: string) => (
                    <span key={c} className="bg-blue-50 text-blue-700 text-xs px-2.5 py-1 rounded-full">{c.trim()}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
