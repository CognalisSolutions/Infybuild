'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useStore } from '@/store/useStore'

interface DashboardData { quotes: any[]; orders: any[]; stats: { totalQuotes: number; activeOrders: number; delivered: number; pending: number } }

export default function DashboardPage() {
  const { user, token } = useStore()
  const [data, setData] = useState<DashboardData>({ quotes: [], orders: [], stats: { totalQuotes: 0, activeOrders: 0, delivered: 0, pending: 0 } })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      if (!token) return
      try {
        const headers = { 'Authorization': `Bearer ${token}` }
        const [qRes, oRes] = await Promise.all([
          fetch('/api/quotes?limit=5', { headers }),
          fetch('/api/orders?limit=5', { headers }),
        ])
        const [qData, oData] = await Promise.all([qRes.json(), oRes.json()])
        const quotes = qData.data || []
        const orders = oData.data || []
        setData({
          quotes, orders,
          stats: {
            totalQuotes: qData.total || 0,
            activeOrders: orders.filter((o: any) => !['DELIVERED','CANCELLED'].includes(o.status)).length,
            delivered: orders.filter((o: any) => o.status === 'DELIVERED').length,
            pending: quotes.filter((q: any) => q.status === 'DRAFT' || q.status === 'QUOTED').length,
          },
        })
      } catch (e) { console.error(e) }
      setLoading(false)
    }
    fetchData()
  }, [token])

  const statusColors: Record<string, string> = {
    DRAFT: 'bg-gray-100 text-gray-700', QUOTED: 'bg-blue-100 text-blue-700', ACCEPTED: 'bg-green-100 text-green-700',
    REJECTED: 'bg-red-100 text-red-700', PENDING: 'bg-yellow-100 text-yellow-700', CONFIRMED: 'bg-blue-100 text-blue-700',
    IN_PRODUCTION: 'bg-purple-100 text-purple-700', SHIPPED: 'bg-indigo-100 text-indigo-700', DELIVERED: 'bg-green-100 text-green-700',
  }

  if (loading) return <div className="space-y-4">{[1,2,3].map(i => <div key={i} className="shimmer h-24 rounded-xl" />)}</div>

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-dark">Welcome back, {user?.name?.split(' ')[0]}!</h1>
        <p className="text-text-muted">Here&apos;s your manufacturing dashboard overview</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Quotes', val: data.stats.totalQuotes, icon: '📋', color: 'bg-blue-50 text-blue-600' },
          { label: 'Active Orders', val: data.stats.activeOrders, icon: '📦', color: 'bg-purple-50 text-purple-600' },
          { label: 'Parts Delivered', val: data.stats.delivered, icon: '✅', color: 'bg-green-50 text-green-600' },
          { label: 'Pending Quotes', val: data.stats.pending, icon: '⏳', color: 'bg-yellow-50 text-yellow-600' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl border border-border-light p-5">
            <div className="flex items-center justify-between mb-2">
              <span className={`text-2xl w-10 h-10 rounded-lg flex items-center justify-center ${s.color}`}>{s.icon}</span>
            </div>
            <p className="text-2xl font-bold text-text-dark">{s.val}</p>
            <p className="text-xs text-text-muted">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3 mb-8">
        <Link href="/quote" className="bg-primary text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-primary-dark transition-colors">Get New Quote</Link>
        <Link href="/dashboard/orders" className="bg-white text-text-body text-sm font-medium px-5 py-2.5 rounded-lg border border-border-light hover:border-primary transition-colors">Track Orders</Link>
        <Link href="/contact" className="bg-white text-text-body text-sm font-medium px-5 py-2.5 rounded-lg border border-border-light hover:border-primary transition-colors">Contact Support</Link>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Quotes */}
        <div className="bg-white rounded-xl border border-border-light p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-text-dark">Recent Quotes</h3>
            <Link href="/dashboard/quotes" className="text-sm text-primary font-medium">View All →</Link>
          </div>
          {data.quotes.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-text-muted mb-3">No quotes yet</p>
              <Link href="/quote" className="text-sm text-primary font-medium">Get your first quote →</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {data.quotes.map((q: any) => (
                <div key={q.id} className="flex items-center justify-between p-3 bg-bg-light rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-text-dark">{q.quoteNumber}</p>
                    <p className="text-xs text-text-muted">{q.items?.length || 0} items | {new Date(q.createdAt).toLocaleDateString('en-IN')}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[q.status] || 'bg-gray-100'}`}>{q.status}</span>
                    <p className="text-sm font-semibold text-text-dark mt-1">₹{q.totalAmount?.toLocaleString('en-IN')}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-xl border border-border-light p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-text-dark">Recent Orders</h3>
            <Link href="/dashboard/orders" className="text-sm text-primary font-medium">View All →</Link>
          </div>
          {data.orders.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-text-muted mb-3">No orders yet</p>
              <Link href="/quote" className="text-sm text-primary font-medium">Start with a quote →</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {data.orders.map((o: any) => (
                <div key={o.id} className="flex items-center justify-between p-3 bg-bg-light rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-text-dark">{o.orderNumber}</p>
                    <p className="text-xs text-text-muted">{new Date(o.createdAt).toLocaleDateString('en-IN')}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[o.status] || 'bg-gray-100'}`}>{o.status.replace(/_/g, ' ')}</span>
                    <p className="text-sm font-semibold text-text-dark mt-1">₹{o.totalAmount?.toLocaleString('en-IN')}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
