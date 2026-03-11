'use client'
import { useState } from 'react'
import Link from 'next/link'
import toast from 'react-hot-toast'

const services = [
  { icon: '⚙️', name: 'CNC Machining', desc: 'Precision turning, milling & drilling. Tolerances up to ±0.01mm. Metals & plastics.', href: '/services/cnc-machining', price: 'From ₹500/part' },
  { icon: '🖨️', name: '3D Printing', desc: '7 technologies: MJF, SLS, FDM, SLA, DMLS, Carbon DLS, PolyJet. 50+ materials.', href: '/services/3d-printing', price: 'From ₹200/part' },
  { icon: '🔧', name: 'Sheet Metal', desc: 'Laser cutting, bending, welding, stamping. 20+ metals available.', href: '/services/sheet-metal', price: 'From ₹300/part' },
  { icon: '🏭', name: 'Injection Moulding', desc: 'High-volume plastic parts. Class 101-105 moulds. 50 to 1M+ parts.', href: '/services/injection-moulding', price: 'From ₹50,000 tooling' },
  { icon: '🔩', name: 'Die Casting', desc: 'Aluminium & zinc alloy casting. Tolerance ±0.076mm. Complex geometries.', href: '/services/die-casting', price: 'From ₹2,000/part' },
  { icon: '🧪', name: 'Vacuum Casting', desc: 'Low-volume urethane casting. Up to 20 units per silicone mould.', href: '/services/vacuum-casting', price: 'From ₹3,000/part' },
  { icon: '🔨', name: 'Compression Moulding', desc: 'Rubber & thermoset composite parts. High strength applications.', href: '/services/compression-moulding', price: 'From ₹1,500/part' },
]

const industries = [
  { icon: '✈️', name: 'Aerospace & Defence' },
  { icon: '🚗', name: 'Automotive' },
  { icon: '📱', name: 'Electronics' },
  { icon: '⚡', name: 'Energy' },
  { icon: '🏗️', name: 'Engineering' },
  { icon: '🏥', name: 'Medical' },
  { icon: '🤖', name: 'Robotics' },
  { icon: '🛒', name: 'Consumer Products' },
  { icon: '🎓', name: 'Education' },
  { icon: '🧵', name: 'Textiles & Apparel' },
]

const testimonials = [
  { company: 'TechMahindra', person: 'Rajesh Kumar, VP Engineering', text: 'InfyBuild reduced our prototyping lead time from 3 weeks to 5 days. Their network of manufacturers across Telangana delivers consistent quality.' },
  { company: 'Bharat Electronics', person: 'Priya Sharma, Procurement Head', text: 'The instant quoting engine is a game-changer. We get competitive prices across 100+ materials with full traceability and ISO compliance.' },
  { company: 'Cyient', person: 'Arun Reddy, Design Lead', text: 'From rapid prototypes to production runs of 10,000+ parts, InfyBuild handles it all. Their CNC machining quality rivals the best globally.' },
]

export default function Home() {
  const [email, setEmail] = useState('')
  const [subscribing, setSubscribing] = useState(false)

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setSubscribing(true)
    try {
      const res = await fetch('/api/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) })
      const data = await res.json()
      if (data.success) {
        toast.success('Subscribed successfully!')
        setEmail('')
      } else {
        toast.error(data.error || 'Something went wrong')
      }
    } catch { toast.error('Failed to subscribe') }
    setSubscribing(false)
  }

  return (
    <div>
      {/* HERO SECTION */}
      <section className="gradient-hero text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 25% 50%, rgba(255,107,0,0.3) 0%, transparent 50%), radial-gradient(circle at 75% 50%, rgba(22,163,74,0.2) 0%, transparent 50%)' }} />
        <div className="max-w-7xl mx-auto px-4 py-20 lg:py-28 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm mb-6">
              <span className="w-2 h-2 bg-accent-light rounded-full animate-pulse" />
              Trusted by 25,000+ engineers across India
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Manufacturing on Demand —{' '}
              <span className="text-primary">Made in India</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl">
              India&apos;s largest network of 2,000+ verified manufacturers. From Telangana to the nation. Get instant quotes, quality parts, delivered fast.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              {[
                { icon: '⚡', text: 'Parts in 5 Days' },
                { icon: '✅', text: 'ISO 9001:2015' },
                { icon: '🔧', text: '16+ Processes, 100+ Materials' },
              ].map((badge) => (
                <div key={badge.text} className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2 text-sm">
                  <span>{badge.icon}</span>
                  <span>{badge.text}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Link href="/quote"
                className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3.5 rounded-lg transition-all shadow-lg hover:shadow-xl text-lg">
                Get Instant Quote
              </Link>
              <Link href="/how-it-works"
                className="border border-white/30 hover:bg-white/10 text-white font-semibold px-8 py-3.5 rounded-lg transition-all text-lg">
                How It Works
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-text-dark mb-4">Manufacturing Capabilities</h2>
            <p className="text-text-muted text-lg max-w-2xl mx-auto">From rapid prototyping to mass production. Choose from 16+ manufacturing processes and 100+ materials.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((s) => (
              <div key={s.name} className="group bg-white border border-border-light rounded-xl p-6 card-hover">
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="text-lg font-bold text-text-dark mb-2 group-hover:text-primary transition-colors">{s.name}</h3>
                <p className="text-sm text-text-muted mb-3">{s.desc}</p>
                <p className="text-sm font-semibold text-primary mb-4">{s.price}</p>
                <div className="flex gap-2">
                  <Link href="/quote" className="text-xs bg-primary text-white px-3 py-1.5 rounded-lg hover:bg-primary-dark transition-colors font-medium">Get Quote</Link>
                  <Link href={s.href} className="text-xs border border-border-light px-3 py-1.5 rounded-lg hover:border-primary hover:text-primary transition-colors font-medium">Learn More</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="py-14 bg-bg-light border-y border-border-light">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-text-muted text-sm font-medium uppercase tracking-wider mb-8">Trusted by leading Indian companies</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-14">
            {['TATA', 'Mahindra', 'L&T', 'BHEL', 'HAL', 'DRDO', 'Infosys'].map((company) => (
              <div key={company} className="text-2xl font-bold text-text-light/50 hover:text-text-muted transition-colors">{company}</div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUE PROPOSITIONS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '🌐', title: 'Massive Network', desc: '2,000+ verified manufacturers across India. CNC, 3D printing, sheet metal, injection moulding — all under one platform. Quality guaranteed.' },
              { icon: '⚡', title: 'Instant Quoting Engine', desc: 'AI-powered quotes in under 60 seconds. Upload your CAD files, select process & material, get DFM feedback and pricing instantly.' },
              { icon: '🛡️', title: 'Quality Assured', desc: 'ISO 9001:2015 certified. Every part undergoes inspection. In-house QA lab. Full traceability from order to delivery.' },
            ].map((vp) => (
              <div key={vp.title} className="text-center p-8 rounded-2xl bg-bg-light border border-border-light">
                <div className="text-5xl mb-5">{vp.icon}</div>
                <h3 className="text-xl font-bold text-text-dark mb-3">{vp.title}</h3>
                <p className="text-text-muted">{vp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 gradient-hero text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-gray-300 text-lg">Four simple steps to get your custom parts manufactured</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', icon: '📁', title: 'Upload CAD Files', desc: 'Upload your 3D models or 2D drawings. We support STEP, STL, IGES, DXF and more.' },
              { step: '02', icon: '⚙️', title: 'Choose Process', desc: 'Select from 16+ processes and 100+ materials. Get instant DFM feedback.' },
              { step: '03', icon: '💳', title: 'Order & Pay', desc: 'Review your quote, place order and pay securely via UPI, Net Banking or cards.' },
              { step: '04', icon: '📦', title: 'Receive Parts', desc: 'Track your order in real-time. Parts delivered to your doorstep in 5-15 days.' },
            ].map((step) => (
              <div key={step.step} className="text-center relative">
                <div className="text-5xl font-extrabold text-white/10 absolute -top-4 left-1/2 -translate-x-1/2">{step.step}</div>
                <div className="relative z-10">
                  <div className="text-4xl mb-4">{step.icon}</div>
                  <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-300">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/how-it-works" className="border border-white/30 hover:bg-white/10 text-white font-semibold px-8 py-3 rounded-lg transition-all">Learn More</Link>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-text-dark mb-4">Industries We Serve</h2>
            <p className="text-text-muted text-lg">Custom manufacturing solutions for every sector</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {industries.map((ind) => (
              <Link key={ind.name} href="/industries"
                className="flex flex-col items-center p-6 rounded-xl border border-border-light hover:border-primary hover:shadow-lg transition-all group">
                <span className="text-3xl mb-3">{ind.icon}</span>
                <span className="text-sm font-medium text-text-dark group-hover:text-primary transition-colors text-center">{ind.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 gradient-cta text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '25,000+', label: 'Customers' },
              { value: '50M+', label: 'Parts Shipped' },
              { value: '2,000+', label: 'Manufacturing Partners' },
              { value: '28', label: 'States Covered' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl md:text-4xl font-extrabold mb-1">{stat.value}</div>
                <div className="text-sm opacity-80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-bg-light">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-text-dark mb-4">What Our Customers Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.company} className="bg-white rounded-2xl p-8 shadow-sm border border-border-light">
                <div className="flex items-center gap-1 text-primary mb-4">
                  {[1,2,3,4,5].map((s) => <span key={s}>★</span>)}
                </div>
                <p className="text-text-body mb-6 italic">&ldquo;{t.text}&rdquo;</p>
                <div>
                  <p className="font-semibold text-text-dark">{t.person}</p>
                  <p className="text-sm text-text-muted">{t.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-text-dark mb-4">Ready to Manufacture Your Parts in India?</h2>
          <p className="text-text-muted text-lg mb-8">Upload your designs and get an instant quote. Join 25,000+ engineers who trust InfyBuild.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/quote"
              className="bg-primary hover:bg-primary-dark text-white font-semibold px-10 py-4 rounded-lg transition-all shadow-lg text-lg">
              Get an Instant Quote
            </Link>
            <Link href="/partner/register"
              className="border-2 border-accent text-accent hover:bg-accent hover:text-white font-semibold px-10 py-4 rounded-lg transition-all text-lg">
              Become a Partner
            </Link>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-16 bg-secondary-50">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold text-text-dark mb-2">Stay Updated</h3>
          <p className="text-text-muted mb-6">Join 10,000+ engineers getting manufacturing insights and industry updates.</p>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email" required
              className="flex-1 px-4 py-3 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm"
            />
            <button type="submit" disabled={subscribing}
              className="bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-lg transition-colors disabled:opacity-50 text-sm whitespace-nowrap">
              {subscribing ? 'Subscribing...' : 'Subscribe Now'}
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
