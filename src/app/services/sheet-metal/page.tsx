import Link from 'next/link'

export default function SheetMetalPage() {
  return (
    <div>
      <section className="gradient-hero text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <div className="text-sm text-primary font-semibold mb-3">MANUFACTURING SERVICE</div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Sheet Metal Services</h1>
            <p className="text-lg text-gray-300 mb-6">Laser cutting, bending, welding, stamping and forming. 20+ metals available. ISO 9001:2015 certified. Pan-India delivery.</p>
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="bg-white/10 rounded-lg px-4 py-2 text-sm">8-Day Lead Time</div>
              <div className="bg-white/10 rounded-lg px-4 py-2 text-sm">From &#8377;300/part</div>
              <div className="bg-white/10 rounded-lg px-4 py-2 text-sm">ISO 9001:2015</div>
            </div>
            <Link href="/quote" className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3.5 rounded-lg transition-all shadow-lg text-lg">Get Instant Quote</Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-text-dark mb-8">Why Choose InfyBuild for Sheet Metal?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '\u{1F3ED}', title: 'Network of Experts', desc: 'Access to specialized sheet metal workshops across India with decades of experience.' },
              { icon: '\u2705', title: 'Quality Guaranteed', desc: 'Every part is inspected against your specifications. Full dimensional reports available.' },
              { icon: '\u{1F69A}', title: 'Fast Delivery', desc: 'Standard and express delivery options. Real-time tracking from production to doorstep.' },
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

      <section className="py-16 bg-bg-light">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-text-dark mb-8">Cutting Technologies</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Laser Cutting', desc: 'High precision cuts up to 25mm thickness. CO2 and fiber laser systems.', tolerance: '\u00b10.1mm' },
              { name: 'Plasma Cutting', desc: 'Cost-effective for thicker plates. Up to 50mm mild steel.', tolerance: '\u00b10.5mm' },
              { name: 'Waterjet Cutting', desc: 'No heat-affected zone. Cuts any material including composites.', tolerance: '\u00b10.13mm' },
            ].map((t) => (
              <div key={t.name} className="bg-white border border-border-light rounded-xl p-6">
                <h3 className="text-lg font-bold text-text-dark mb-2">{t.name}</h3>
                <p className="text-sm text-text-muted mb-2">{t.desc}</p>
                <p className="text-sm font-medium text-primary">Tolerance: {t.tolerance}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 gradient-cta text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Get Started with Sheet Metal</h2>
          <p className="text-lg opacity-90 mb-8">Upload your DXF or STEP files and receive an instant quote</p>
          <Link href="/quote" className="bg-white text-primary font-semibold px-10 py-4 rounded-lg hover:bg-gray-100 transition-all text-lg inline-block">Get Instant Quote</Link>
        </div>
      </section>
    </div>
  )
}
