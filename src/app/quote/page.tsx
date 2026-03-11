'use client'
import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { useStore } from '@/store/useStore'

const processMaterials: Record<string, string[]> = {
  CNC_MACHINING: ['Aluminium 6061','Aluminium 7075','Steel 1018','Steel 4140','SS 304','SS 316','Brass','Copper','Titanium Grade 5','ABS','Nylon 6','PEEK','POM/Delrin','Polycarbonate','PTFE','Acrylic'],
  PRINTING_3D: ['PA12 Nylon','PA11','ABS-like Resin','Tough Resin','PLA','PETG','TPU','Aluminium AlSi10Mg','SS 316L','Titanium Ti6Al4V'],
  SHEET_METAL: ['Mild Steel','SS 304','SS 316','Aluminium 5052','Aluminium 6061','Brass','Copper','Galvanized Steel'],
  INJECTION_MOULDING: ['ABS','PA6 Nylon','Polycarbonate','PP','POM','PBT','PEEK','TPV'],
  DIE_CASTING: ['Aluminium A380','Aluminium A360','Zamak 3','Zamak 5'],
  VACUUM_CASTING: ['PU Rigid','PU Flexible','PU Clear','ABS-like','PP-like','Rubber-like'],
  COMPRESSION_MOULDING: ['Natural Rubber','Silicone','EPDM','Neoprene','Viton','BMC','SMC'],
}

const processFinishes: Record<string, string[]> = {
  CNC_MACHINING: ['As machined','Bead blasted','Anodized Type II','Anodized Type III','Powder coated','Electropolished','Passivated','Black oxide','Nickel plated'],
  PRINTING_3D: ['As printed','Bead blasted','Vapor smoothed','Dyed','Spray painted','Clear coated'],
  SHEET_METAL: ['Raw','Powder coated','Anodized','Galvanized','Electropolished','Painted'],
  INJECTION_MOULDING: ['As moulded','Textured (SPI)','Polished','Painted','Pad printed'],
  DIE_CASTING: ['As cast','Machined','Powder coated','Anodized','Painted'],
  VACUUM_CASTING: ['As cast','Painted','Textured'],
  COMPRESSION_MOULDING: ['As moulded','Painted','Coated'],
}

const processBasePrices: Record<string, number> = {
  CNC_MACHINING: 1500, PRINTING_3D: 500, SHEET_METAL: 800,
  INJECTION_MOULDING: 50000, DIE_CASTING: 2000, VACUUM_CASTING: 3000, COMPRESSION_MOULDING: 1800,
}

const materialMultipliers: Record<string, number> = {
  'Titanium Grade 5': 3, 'Titanium Ti6Al4V': 3, 'PEEK': 2.5, 'SS 316': 1.4, 'SS 316L': 1.4,
  'Aluminium 7075': 1.3, 'Copper': 1.5, 'Brass': 1.3, 'ABS': 0.7, 'Nylon 6': 0.8, 'PA12 Nylon': 0.9,
}

interface PartConfig {
  fileId: string; fileName: string; originalName: string; fileSize: number;
  process: string; material: string; finish: string; quantity: number; specs: string;
  unitPrice: number; totalPrice: number; leadTime: number;
}

function calcPrice(process: string, material: string, qty: number, finish: string) {
  const base = processBasePrices[process] || 1500
  const matMult = materialMultipliers[material] || 1
  let finishMult = 1
  if (finish && !finish.includes('As ') && finish !== 'Raw') {
    if (finish.includes('Type III') || finish.includes('Electropolished')) finishMult = 1.3
    else if (finish.includes('Anodized') || finish.includes('Powder')) finishMult = 1.2
    else finishMult = 1.1
  }
  let disc = 1
  if (qty >= 500) disc = 0.7; else if (qty >= 100) disc = 0.8; else if (qty >= 50) disc = 0.85; else if (qty >= 10) disc = 0.9
  const unit = Math.round(base * matMult * finishMult * disc)
  return { unitPrice: unit, totalPrice: unit * qty }
}

function getLeadTime(process: string) {
  const t: Record<string, number> = { CNC_MACHINING: 7, PRINTING_3D: 5, SHEET_METAL: 8, INJECTION_MOULDING: 38, DIE_CASTING: 15, VACUUM_CASTING: 12, COMPRESSION_MOULDING: 15 }
  return t[process] || 10
}

export default function QuotePage() {
  const router = useRouter()
  const { isAuthenticated, token } = useStore()
  const [step, setStep] = useState(1)
  const [uploading, setUploading] = useState(false)
  const [parts, setParts] = useState<PartConfig[]>([])
  const [submitting, setSubmitting] = useState(false)
  const [dragOver, setDragOver] = useState(false)

  const handleFiles = useCallback(async (files: FileList | null) => {
    if (!files || files.length === 0) return
    setUploading(true)
    const allowed = ['.stl','.step','.stp','.iges','.igs','.obj','.3mf','.dxf','.dwg','.pdf']

    for (let i = 0; i < Math.min(files.length, 20); i++) {
      const file = files[i]
      const ext = '.' + file.name.split('.').pop()?.toLowerCase()
      if (!allowed.includes(ext)) { toast.error(`${file.name}: unsupported format`); continue }
      if (file.size > 50 * 1024 * 1024) { toast.error(`${file.name}: too large (max 50MB)`); continue }

      const formData = new FormData()
      formData.append('file', file)
      try {
        const res = await fetch('/api/upload', { method: 'POST', body: formData,
          headers: token ? { 'Authorization': `Bearer ${token}` } : {} })
        const data = await res.json()
        if (data.success) {
          const defaultProcess = 'CNC_MACHINING'
          const defaultMat = processMaterials[defaultProcess][0]
          const defaultFinish = processFinishes[defaultProcess][0]
          const { unitPrice, totalPrice } = calcPrice(defaultProcess, defaultMat, 1, defaultFinish)
          setParts((prev) => [...prev, {
            fileId: data.file.id, fileName: data.file.fileName, originalName: data.file.originalName,
            fileSize: data.file.fileSize, process: defaultProcess, material: defaultMat,
            finish: defaultFinish, quantity: 1, specs: '', unitPrice, totalPrice, leadTime: getLeadTime(defaultProcess),
          }])
        } else { toast.error(data.error || `Failed to upload ${file.name}`) }
      } catch { toast.error(`Failed to upload ${file.name}`) }
    }
    setUploading(false)
    if (parts.length > 0 || files.length > 0) setStep(2)
  }, [token, parts.length])

  const updatePart = (idx: number, field: string, value: string | number) => {
    setParts((prev) => {
      const updated = [...prev]
      const part = { ...updated[idx], [field]: value }

      if (field === 'process') {
        part.material = processMaterials[value as string]?.[0] || ''
        part.finish = processFinishes[value as string]?.[0] || ''
        part.leadTime = getLeadTime(value as string)
      }

      const { unitPrice, totalPrice } = calcPrice(part.process, part.material, part.quantity, part.finish)
      part.unitPrice = unitPrice
      part.totalPrice = totalPrice
      updated[idx] = part
      return updated
    })
  }

  const removePart = (idx: number) => setParts((prev) => prev.filter((_, i) => i !== idx))

  const subtotal = parts.reduce((sum, p) => sum + p.totalPrice, 0)
  const gst = Math.round(subtotal * 0.18)
  const grandTotal = subtotal + gst
  const maxLead = parts.length > 0 ? Math.max(...parts.map((p) => p.leadTime)) : 0

  const handleSubmitQuote = async () => {
    if (!isAuthenticated) { toast.error('Please login to submit a quote'); router.push('/login'); return }
    if (parts.length === 0) { toast.error('Add at least one part'); return }

    setSubmitting(true)
    try {
      const res = await fetch('/api/quotes', {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({
          items: parts.map((p) => ({ fileName: p.originalName, fileUrl: p.fileName, process: p.process, material: p.material, finish: p.finish, quantity: p.quantity, specs: p.specs })),
        }),
      })
      const data = await res.json()
      if (data.success) {
        toast.success(`Quote ${data.data.quoteNumber} created!`)
        router.push('/dashboard/quotes')
      } else { toast.error(data.error || 'Failed to create quote') }
    } catch { toast.error('Something went wrong') }
    setSubmitting(false)
  }

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / 1048576).toFixed(1) + ' MB'
  }

  return (
    <div className="min-h-screen bg-bg-light">
      {/* Header */}
      <div className="bg-secondary text-white py-10">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl font-bold mb-2">Instant Quote</h1>
          <p className="text-gray-300">Upload your files, configure parts, and get pricing in seconds</p>
        </div>
      </div>

      {/* Step Indicator */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center gap-2 mb-8">
          {[{ n: 1, t: 'Upload Files' }, { n: 2, t: 'Configure Parts' }, { n: 3, t: 'Review & Submit' }].map((s, i) => (
            <div key={s.n} className="flex items-center gap-2">
              <button onClick={() => { if (s.n <= step || (s.n === 2 && parts.length > 0) || (s.n === 3 && parts.length > 0)) setStep(s.n) }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${step >= s.n ? 'bg-primary text-white' : 'bg-white text-text-muted border border-border-light'}`}>
                <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border border-current">{s.n}</span>
                {s.t}
              </button>
              {i < 2 && <div className={`w-8 h-0.5 ${step > s.n ? 'bg-primary' : 'bg-border-light'}`} />}
            </div>
          ))}
        </div>

        {/* Step 1: Upload */}
        {step === 1 && (
          <div className="bg-white rounded-2xl border border-border-light p-8">
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFiles(e.dataTransfer.files) }}
              className={`border-2 border-dashed rounded-xl p-16 text-center transition-all cursor-pointer ${dragOver ? 'border-primary bg-primary-50' : 'border-border-default hover:border-primary/50'}`}
              onClick={() => document.getElementById('file-input')?.click()}
            >
              <div className="text-6xl mb-4">📁</div>
              <h3 className="text-xl font-bold text-text-dark mb-2">
                {uploading ? 'Uploading...' : 'Drag & Drop your CAD files here'}
              </h3>
              <p className="text-text-muted mb-4">or click to browse files</p>
              <p className="text-xs text-text-light">Supported: STL, STEP, STP, IGES, OBJ, 3MF, DXF, DWG, PDF | Max 50MB per file | Up to 20 files</p>
              <input id="file-input" type="file" multiple accept=".stl,.step,.stp,.iges,.igs,.obj,.3mf,.dxf,.dwg,.pdf"
                onChange={(e) => handleFiles(e.target.files)} className="hidden" />
            </div>

            {parts.length > 0 && (
              <div className="mt-6">
                <h4 className="font-semibold text-text-dark mb-3">Uploaded Files ({parts.length})</h4>
                <div className="space-y-2">
                  {parts.map((p, i) => (
                    <div key={i} className="flex items-center justify-between bg-bg-light rounded-lg px-4 py-3">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">📄</span>
                        <div>
                          <p className="text-sm font-medium text-text-dark">{p.originalName}</p>
                          <p className="text-xs text-text-muted">{formatSize(p.fileSize)}</p>
                        </div>
                      </div>
                      <button onClick={() => removePart(i)} className="text-red-500 hover:text-red-700 text-sm">Remove</button>
                    </div>
                  ))}
                </div>
                <button onClick={() => setStep(2)} className="mt-4 bg-primary text-white font-semibold px-6 py-2.5 rounded-lg hover:bg-primary-dark transition-colors">
                  Configure Parts →
                </button>
              </div>
            )}
          </div>
        )}

        {/* Step 2: Configure */}
        {step === 2 && (
          <div className="space-y-6">
            {parts.map((part, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-border-light p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">📄</span>
                    <div>
                      <h4 className="font-semibold text-text-dark">{part.originalName}</h4>
                      <p className="text-xs text-text-muted">{formatSize(part.fileSize)}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-primary">₹{part.totalPrice.toLocaleString('en-IN')}</p>
                    <p className="text-xs text-text-muted">₹{part.unitPrice.toLocaleString('en-IN')}/part</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-text-muted mb-1">Process</label>
                    <select value={part.process} onChange={(e) => updatePart(idx, 'process', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-border-light text-sm bg-white focus:outline-none focus:border-primary">
                      {Object.keys(processMaterials).map((p) => <option key={p} value={p}>{p.replace(/_/g, ' ')}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-text-muted mb-1">Material</label>
                    <select value={part.material} onChange={(e) => updatePart(idx, 'material', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-border-light text-sm bg-white focus:outline-none focus:border-primary">
                      {(processMaterials[part.process] || []).map((m) => <option key={m}>{m}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-text-muted mb-1">Surface Finish</label>
                    <select value={part.finish} onChange={(e) => updatePart(idx, 'finish', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-border-light text-sm bg-white focus:outline-none focus:border-primary">
                      {(processFinishes[part.process] || []).map((f) => <option key={f}>{f}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-text-muted mb-1">Quantity</label>
                    <input type="number" min={1} max={10000} value={part.quantity}
                      onChange={(e) => updatePart(idx, 'quantity', parseInt(e.target.value) || 1)}
                      className="w-full px-3 py-2 rounded-lg border border-border-light text-sm focus:outline-none focus:border-primary" />
                  </div>
                </div>

                <div className="mt-3">
                  <label className="block text-xs font-medium text-text-muted mb-1">Special Instructions</label>
                  <textarea value={part.specs} onChange={(e) => updatePart(idx, 'specs', e.target.value)} rows={2}
                    className="w-full px-3 py-2 rounded-lg border border-border-light text-sm focus:outline-none focus:border-primary"
                    placeholder="Tolerances, threading, surface roughness, etc." />
                </div>

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-border-light">
                  <span className="text-xs text-text-muted">Lead time: {part.leadTime} business days</span>
                  <button onClick={() => removePart(idx)} className="text-xs text-red-500 hover:text-red-700">Remove Part</button>
                </div>
              </div>
            ))}

            <div className="flex items-center justify-between">
              <button onClick={() => { setStep(1) }} className="text-sm text-primary font-medium">← Add More Files</button>
              <button onClick={() => setStep(3)} className="bg-primary text-white font-semibold px-6 py-2.5 rounded-lg hover:bg-primary-dark transition-colors">
                Review Quote →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Review */}
        {step === 3 && (
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-white rounded-2xl border border-border-light p-6">
                <h3 className="font-bold text-text-dark mb-4">Order Summary</h3>
                <div className="space-y-3">
                  {parts.map((p, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-bg-light rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-text-dark">{p.originalName}</p>
                        <p className="text-xs text-text-muted">{p.process.replace(/_/g, ' ')} | {p.material} | {p.finish} | Qty: {p.quantity}</p>
                      </div>
                      <p className="font-semibold text-text-dark">₹{p.totalPrice.toLocaleString('en-IN')}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-border-light p-6 sticky top-24">
                <h3 className="font-bold text-text-dark mb-4">Price Breakdown</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between"><span className="text-text-muted">Subtotal</span><span className="font-medium">₹{subtotal.toLocaleString('en-IN')}</span></div>
                  <div className="flex justify-between"><span className="text-text-muted">GST (18%)</span><span className="font-medium">₹{gst.toLocaleString('en-IN')}</span></div>
                  <div className="flex justify-between"><span className="text-text-muted">Shipping</span><span className="text-accent font-medium">Free</span></div>
                  <div className="border-t border-border-light pt-3 flex justify-between">
                    <span className="font-bold text-text-dark">Grand Total</span>
                    <span className="font-bold text-xl text-primary">₹{grandTotal.toLocaleString('en-IN')}</span>
                  </div>
                  <p className="text-xs text-text-muted">Estimated delivery: {maxLead} business days</p>
                </div>

                <button onClick={handleSubmitQuote} disabled={submitting}
                  className="w-full mt-6 bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50 shadow-primary">
                  {submitting ? 'Submitting...' : isAuthenticated ? 'Submit Quote Request' : 'Login to Submit Quote'}
                </button>

                <button onClick={() => setStep(2)} className="w-full mt-2 text-sm text-text-muted hover:text-primary py-2">
                  ← Back to Configure
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
