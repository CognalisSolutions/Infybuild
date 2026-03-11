'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useStore } from '@/store/useStore'

const orderSteps = ['CONFIRMED', 'IN_PRODUCTION', 'QUALITY_CHECK', 'SHIPPED', 'DELIVERED']

export default function OrdersPage() {
  const { token } = useStore()
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('ALL')
  const [selectedOrder, setSelectedOrder] = useState<any>(null)

  useEffect(() => {
    async function fetchOrders() {
      if (!token) return
      const params = filter !== 'ALL' ? `?status=${filter}` : ''
      try {
        const res = await fetch(`/api/orders${params}`, { headers: { 'Authorization': `Bearer ${token}` } })
        const data = await res.json()
        setOrders(data.data || [])
      } catch (e) { console.error(e) }
      setLoading(false)
    }
    fetchOrders()
  }, [token, filter])

  const statusColors: Record<string, string> = {
    PENDING: 'bg-yellow-100 text-yellow-700', CONFIRMED: 'bg-blue-100 text-blue-700',
    IN_PRODUCTION: 'bg-purple-100 text-purple-700', QUALITY_CHECK: 'bg-indigo-100 text-indigo-700',
    SHIPPED: 'bg-cyan-100 text-cyan-700', DELIVERED: 'bg-green-100 text-green-700', CANCELLED: 'bg-red-100 text-red-700',
  }
  const filters = ['ALL','PENDING','CONFIRMED','IN_PRODUCTION','QUALITY_CHECK','SHIPPED','DELIVERED']

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-text-dark">My Orders</h1><p className="text-text-muted text-sm">Track your manufacturing orders</p></div>
        <Link href="/quote" className="bg-primary text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-primary-dark">New Order</Link>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {filters.map((s) => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${filter === s ? 'bg-primary text-white' : 'bg-white border border-border-light text-text-muted hover:border-primary'}`}>
            {s.replace(/_/g, ' ')}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="shimmer h-20 rounded-xl" />)}</div>
      ) : orders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-border-light p-12 text-center">
          <div className="text-5xl mb-4">📦</div>
          <h3 className="text-lg font-bold text-text-dark mb-2">No orders yet</h3>
          <p className="text-text-muted mb-6">Accept a quote to create your first order</p>
          <Link href="/dashboard/quotes" className="bg-primary text-white font-semibold px-6 py-3 rounded-lg">View Quotes</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((o) => (
            <div key={o.id} className="bg-white rounded-xl border border-border-light p-5 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setSelectedOrder(selectedOrder?.id === o.id ? null : o)}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <h4 className="font-semibold text-text-dark">{o.orderNumber}</h4>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[o.status]}`}>{o.status.replace(/_/g, ' ')}</span>
                  </div>
                  <p className="text-xs text-text-muted mt-1">
                    Ordered {new Date(o.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    {o.trackingNumber && ` | Tracking: ${o.trackingNumber}`}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-primary">₹{o.totalAmount?.toLocaleString('en-IN')}</p>
                  {o.estimatedDelivery && <p className="text-xs text-text-muted">ETA: {new Date(o.estimatedDelivery).toLocaleDateString('en-IN')}</p>}
                </div>
              </div>

              {/* Progress Bar */}
              {o.status !== 'CANCELLED' && o.status !== 'PENDING' && (
                <div className="mt-4">
                  <div className="flex items-center gap-1">
                    {orderSteps.map((step, i) => {
                      const stepIdx = orderSteps.indexOf(o.status)
                      const isComplete = i <= stepIdx
                      const isCurrent = i === stepIdx
                      return (
                        <div key={step} className="flex-1 flex items-center gap-1">
                          <div className={`h-1.5 flex-1 rounded-full ${isComplete ? 'bg-accent' : 'bg-border-light'}`} />
                          {isCurrent && <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />}
                        </div>
                      )
                    })}
                  </div>
                  <div className="flex justify-between mt-1">
                    {orderSteps.map((step) => (
                      <span key={step} className="text-[9px] text-text-light">{step.replace(/_/g, ' ').slice(0, 8)}</span>
                    ))}
                  </div>
                </div>
              )}

              {selectedOrder?.id === o.id && o.quote?.items && (
                <div className="mt-4 pt-4 border-t border-border-light animate-fade-in">
                  <h5 className="text-sm font-semibold mb-3">Order Items</h5>
                  <div className="space-y-2">
                    {o.quote.items.map((item: any) => (
                      <div key={item.id} className="flex justify-between items-center p-3 bg-bg-light rounded-lg text-sm">
                        <div>
                          <p className="font-medium text-text-dark">{item.fileName}</p>
                          <p className="text-xs text-text-muted">{item.process.replace(/_/g, ' ')} | {item.material} | Qty: {item.quantity}</p>
                        </div>
                        <p className="font-semibold">₹{item.totalPrice?.toLocaleString('en-IN')}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
