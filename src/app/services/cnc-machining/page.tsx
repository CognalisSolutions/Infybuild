'use client'
import { useState } from 'react'
import Link from 'next/link'

const materials = [
  { name: 'Aluminium 6061', type: 'Metal', props: 'Lightweight, corrosion resistant', price: '₹800/part' },
  { name: 'Aluminium 7075', type: 'Metal', props: 'High strength, aerospace grade', price: '₹1,200/part' },
  { name: 'Steel 1018', type: 'Metal', props: 'Low carbon, good machinability', price: '₹900/part' },
  { name: 'Steel 4140', type: 'Metal', props: 'High tensile, heat treatable', price: '₹1,100/part' },
  { name: 'SS 304', type: 'Metal', props: 'Corrosion resistant, food grade', price: '₹1,300/part' },
  { name: 'SS 316', type: 'Metal', props: 'Marine grade, chemical resistant', price: '₹1,500/part' },
  { name: 'Brass', type: 'Metal', props: 'Excellent machinability', price: '₹1,100/part' },
  { name: 'Copper', type: 'Metal', props: 'High conductivity', price: '₹1,400/part' },
  { name: 'Titanium Grade 5', type: 'Metal', props: 'Extreme strength, lightweight', price: '₹4,500/part' },
  { name: 'ABS', type: 'Plastic', props: 'Impact resistant, common', price: '₹500/part' },
  { name: 'Nylon (PA6)', type: 'Plastic', props: 'Wear resistant, flexible', price: '₹600/part' },
  { name: 'PEEK', type: 'Plastic', props: 'High temp, chemical resistant', price: '₹3,500/part' },
  { name: 'POM/Delrin', type: 'Plastic', props: 'Low friction, stiff', price: '₹550/part' },
  { name: 'Polycarbonate', type: 'Plastic', props: 'Transparent, impact proof', price: '₹600/part' },
]

const finishes = ['As Machined','Bead Blasting','Anodizing Type II','Anodizing Type III (Hardcoat)','Powder Coating','Electropolishing','Passivation','Nickel Plating','Black Oxide','Chromate Conversion']

const faqs = [
  { q: 'What is the minimum order quantity?', a: 'There is no minimum order quantity. We accept orders from 1 piece to 10,000+ pieces.' },
  { q: 'What file formats do you accept?', a: 'We accept STEP, STP, IGES, IGS, STL, OBJ, 3MF, DXF, DWG, and PDF files.' },
  { q: 'What are the standard tolerances?', a: 'Our standard tolerance is ±0.05mm. Tight tolerances up to ±0.01mm available upon request.' },
  { q: 'How fast can I get my parts?', a: 'Standard lead time is 7 business days. Express delivery in 3-5 days available at additional cost.' },
  { q: 'Do you provide material certificates?', a: 'Yes, we provide material test certificates (MTC) and certificates of conformance (CoC) with every order.' },
]

export default function CNCMachiningPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div>
      {/* Hero */}
      <section className="gradient-hero text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <div className="text-sm text-primary font-semibold mb-3">MANUFACTURING SERVICE</div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">CNC Machining Services</h1>
            <p className="text-lg text-gray-300 mb-6">Precision CNC turning, milling, and drilling. Tight tolerances up to ±0.01mm. 50+ metals and plastics available. ISO 9001:2015 certified quality.</p>
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="bg-white/10 rounded-lg px-4 py-2 text-sm">⚡ 7-Day Lead Time</div>
              <div className="bg-white/10 rounded-lg px-4 py-2 text-sm">📏 ±0.01mm Tolerance</div>
              <div className="bg-white/10 rounded-lg px-4 py-2 text-sm">📐 Max 2000×750×600mm</div>
              <div className="bg-white/10 rounded-lg px-4 py-2 text-sm">💰 From ₹500/part</div>
            </div>
            <Link href="/quote" className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3.5 rounded-lg transition-all shadow-lg text-lg">Get Instant Quote</Link>
          </div>
        </div>
      </section>

      {/* Processes */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-text-dark mb-8">CNC Processes</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'CNC Turning', desc: 'Rotational parts: shafts, pins, bushings, couplings. Up to 500mm diameter.', icon: '🔄' },
              { name: 'CNC Milling', desc: '3, 4, and 5-axis milling for complex geometries. Up to 2000mm length.', icon: '⚙️' },
              { name: 'CNC Drilling', desc: 'Precision holes, tapping, reaming. Positional accuracy ±0.025mm.', icon: '🔩' },
              { name: 'Wire EDM', desc: 'Complex internal shapes, thin walls, hardened materials.', icon: '⚡' },
              { name: 'Surface Grinding', desc: 'Flat surface finishing to Ra 0.1μm. Parallelism within 0.005mm.', icon: '✨' },
              { name: 'Multi-Axis Machining', desc: '5-axis simultaneous machining for aerospace & medical parts.', icon: '🎯' },
            ].map((p) => (
              <div key={p.name} className="border border-border-light rounded-xl p-6 card-hover">
                <span className="text-3xl mb-3 block">{p.icon}</span>
                <h3 className="text-lg font-bold text-text-dark mb-2">{p.name}</h3>
                <p className="text-sm text-text-muted">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Materials */}
      <section className="py-16 bg-bg-light">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-text-dark mb-8">Available Materials</h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl border border-border-light overflow-hidden">
              <thead><tr className="bg-secondary text-white"><th className="px-4 py-3 text-left text-sm font-semibold">Material</th><th className="px-4 py-3 text-left text-sm font-semibold">Type</th><th className="px-4 py-3 text-left text-sm font-semibold">Properties</th><th className="px-4 py-3 text-left text-sm font-semibold">Starting Price</th></tr></thead>
              <tbody>
                {materials.map((m, i) => (
                  <tr key={m.name} className={`border-t border-border-light ${i % 2 === 0 ? 'bg-white' : 'bg-bg-light'}`}>
                    <td className="px-4 py-3 text-sm font-medium text-text-dark">{m.name}</td>
                    <td className="px-4 py-3 text-sm"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${m.type === 'Metal' ? 'bg-blue-50 text-blue-700' : 'bg-green-50 text-green-700'}`}>{m.type}</span></td>
                    <td className="px-4 py-3 text-sm text-text-muted">{m.props}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-primary">{m.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Finishes */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-text-dark mb-8">Surface Finishes</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {finishes.map((f) => (
              <div key={f} className="bg-bg-light border border-border-light rounded-lg px-4 py-3 text-sm font-medium text-text-dark text-center hover:border-primary transition-colors">{f}</div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-bg-light">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-text-dark mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-border-light overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between px-6 py-4 text-left">
                  <span className="font-semibold text-text-dark text-sm">{faq.q}</span>
                  <span className={`text-xl transition-transform ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                {openFaq === i && <div className="px-6 pb-4 text-sm text-text-muted animate-fade-in">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 gradient-cta text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Your CNC Parts?</h2>
          <p className="text-lg opacity-90 mb-8">Upload your CAD files and get an instant quote with DFM feedback</p>
          <Link href="/quote" className="bg-white text-primary font-semibold px-10 py-4 rounded-lg hover:bg-gray-100 transition-all text-lg inline-block">Get Instant Quote</Link>
        </div>
      </section>
    </div>
  )
}
