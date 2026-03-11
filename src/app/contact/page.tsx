'use client'
import { useState } from 'react'
import toast from 'react-hot-toast'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', message: '', type: 'GENERAL' })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const update = (f: string, v: string) => setForm({ ...form, [f]: v })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) { toast.error('Please fill required fields'); return }
    setLoading(true)
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const data = await res.json()
      if (data.success) { toast.success('Message sent!'); setSubmitted(true) }
      else toast.error(data.error || 'Failed to send')
    } catch { toast.error('Something went wrong') }
    setLoading(false)
  }

  return (
    <div>
      <section className="gradient-hero text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg text-gray-300">Get in touch with our engineering and support team</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <h2 className="text-2xl font-bold text-text-dark mb-6">Send us a message</h2>
            {submitted ? (
              <div className="bg-accent-50 border border-accent/20 rounded-2xl p-12 text-center">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-xl font-bold text-text-dark mb-2">Thank you!</h3>
                <p className="text-text-muted mb-4">Your message has been received. Our team will respond within 24 hours.</p>
                <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', company: '', message: '', type: 'GENERAL' }) }} className="text-primary font-medium">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><label className="block text-sm font-medium mb-1">Full Name *</label><input type="text" required value={form.name} onChange={(e) => update('name', e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm" placeholder="Your name" /></div>
                  <div><label className="block text-sm font-medium mb-1">Email *</label><input type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm" placeholder="you@company.com" /></div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><label className="block text-sm font-medium mb-1">Phone</label><input type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm" placeholder="+91 98765 43210" /></div>
                  <div><label className="block text-sm font-medium mb-1">Company</label><input type="text" value={form.company} onChange={(e) => update('company', e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm" placeholder="Company name" /></div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Inquiry Type</label>
                  <select value={form.type} onChange={(e) => update('type', e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm bg-white">
                    <option value="GENERAL">General Inquiry</option><option value="QUOTE">Quote Request</option><option value="SUPPORT">Technical Support</option><option value="PARTNERSHIP">Partnership</option>
                  </select>
                </div>
                <div><label className="block text-sm font-medium mb-1">Message *</label><textarea required value={form.message} onChange={(e) => update('message', e.target.value)} rows={5} className="w-full px-3 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm" placeholder="Tell us about your project..." /></div>
                <button type="submit" disabled={loading} className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50">
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-text-dark mb-6">Get in Touch</h2>
              <div className="space-y-6">
                {[
                  { icon: '📍', title: 'Head Office', text: 'InfyBuild Technologies Pvt. Ltd.\nHITEC City, Madhapur\nHyderabad, Telangana 500081' },
                  { icon: '📞', title: 'Phone', text: '+91 40 1234 5678\n+91 98765 43210 (WhatsApp)' },
                  { icon: '📧', title: 'Email', text: 'info@infybuild.in\nsupport@infybuild.in\npartners@infybuild.in' },
                  { icon: '🕐', title: 'Working Hours', text: 'Monday - Saturday\n9:00 AM - 6:00 PM IST' },
                ].map((c) => (
                  <div key={c.title} className="flex gap-4">
                    <span className="text-2xl mt-1">{c.icon}</span>
                    <div>
                      <h3 className="font-semibold text-text-dark">{c.title}</h3>
                      <p className="text-sm text-text-muted whitespace-pre-line">{c.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-bg-light rounded-2xl p-8 text-center border border-border-light">
              <div className="text-5xl mb-3">🗺️</div>
              <p className="text-sm text-text-muted">HITEC City, Hyderabad, Telangana</p>
              <p className="text-xs text-text-light mt-1">Interactive map integration available</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
