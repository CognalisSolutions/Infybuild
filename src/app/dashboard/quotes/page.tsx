'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { useStore } from '@/store/useStore'

export default function QuotesPage() {
  const { token } = useStore()
  const router = useRouter()
  const [quotes, setQuotes] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('ALL')
  const [selectedQuote, setSelectedQuote] = useState<any>(null)

  const fetchQuotes = async () => {
    if (!token) return
    setLoading(true)
    const params = filter !== 'ALL' ? `?status=${filter}` : ''
    try {
      const res = await fetch(`/api/quotes${params}`, { headers: { 'Authorization': `Bearer ${token}` } })
      const data = await res.json()
      setQuotes(data.data || [])
    } catch (e) { console.error(e) }
    setLoading(false)
  }

  useEffect(() => { fetchQuotes() }, [token, filter])

  const handleCreateOrder = async (quoteId: string) => {
    try {
      const res = await fetch('/api/orders', {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ quoteId }),
      })
      const data = await res.json()
      if (data.success) {
        toast.success(`Order ${data.data.orderNumber} created!`)
        router.push('/dashboard/orders')
      } else { toast.error(data.error) }
    } catch { toast.error('Failed to create order') }
  }

  const statuses = ['ALL', 'DRAFT', 'QUOTED', 'ACCEPTED', 'REJECTED', 'EXPIRED']
  const statusColors: Record<string, string> = {
    DRAFT: 'bg-gray-100 text-gray-700', QUOTED: 'bg-blue-100 text-blue-700', ACCEPTED: 'bg-green-100 text-green-700',
    REJECTED: 'bg-red-100 text-red-700', EXPIRED: 'bg-orange-100 text-orange-700',
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text-dark">My Quotes</h1>
          <p className="text-text-muted text-sm">Manage and track all your quote requests</p>
        </div>
        <Link href="/quote" className="bg-primary text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-primary-dark">New Quote</Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        {statuses.map((s) => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${filter === s ? 'bg-primary text-white' : 'bg-white border border-border-light text-text-muted hover:border-primary'}`}>
            {s}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="shimmer h-20 rounded-xl" />)}</div>
      ) : quotes.length === 0 ? (
        <div className="bg-white rounded-2xl border border-border-light p-12 text-center">
          <div className="text-5xl mb-4">📋</div>
          <h3 className="text-lg font-bold text-text-dark mb-2">No quotes yet</h3>
          <p className="text-text-muted mb-6">Upload your CAD files and get an instant quote</p>
          <Link href="/quote" className="bg-primary text-white font-semibold px-6 py-3 rounded-lg">Get Your First Quote</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {quotes.map((q) => (
            <div key={q.id} className="bg-white rounded-xl border border-border-light p-5 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setSelectedQuote(selectedQuote?.id === q.id ? null : q)}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <h4 className="font-semibold text-text-dark">{q.quoteNumber}</h4>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[q.status]}`}>{q.status}</span>
                  </div>
                  <p className="text-xs text-text-muted mt-1">{q.items?.length} items | Created {new Date(q.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-primary">₹{q.totalAmount?.toLocaleString('en-IN')}</p>
                  <p className="text-xs text-text-muted">excl. GST</p>
                </div>
              </div>

              {selectedQuote?.id === q.id && (
                <div className="mt-4 pt-4 border-t border-border-light animate-fade-in">
                  <h5 className="text-sm font-semibold mb-3">Quote Items</h5>
                  <div className="space-y-2 mb-4">
                    {q.items?.map((item: any) => (
                      <div key={item.id} className="flex justify-between items-center p-3 bg-bg-light rounded-lg text-sm">
                        <div>
                          <p className="font-medium text-text-dark">{item.fileName}</p>
                          <p className="text-xs text-text-muted">{item.process.replace(/_/g,' ')} | {item.material} | {item.finish || 'Standard'} | Qty: {item.quantity}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">₹{item.totalPrice?.toLocaleString('en-IN')}</p>
                          <p className="text-xs text-text-muted">₹{item.unitPrice?.toLocaleString('en-IN')}/pc</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between p-3 bg-primary-50 rounded-lg">
                    <span className="font-semibold text-sm">Total (excl. GST)</span>
                    <span className="font-bold text-primary text-lg">₹{q.totalAmount?.toLocaleString('en-IN')}</span>
                  </div>
                  {q.status === 'QUOTED' && (
                    <div className="flex gap-3 mt-4">
                      <button onClick={(e) => { e.stopPropagation(); handleCreateOrder(q.id) }}
                        className="bg-accent text-white text-sm font-semibold px-5 py-2 rounded-lg hover:bg-accent-dark">
                        Accept & Place Order
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
