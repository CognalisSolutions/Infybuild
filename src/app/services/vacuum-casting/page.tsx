import Link from 'next/link'

export default function VacuumCastingPage() {
  return (
    <div>
      <section className="gradient-hero text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <div className="text-sm text-primary font-semibold mb-3">MANUFACTURING SERVICE</div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Vacuum Casting Services</h1>
            <p className="text-lg text-gray-300 mb-6">Low-volume urethane casting with silicone moulds. Up to 20 units per mould. Ideal for bridge production and functional prototypes.</p>
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="bg-white/10 rounded-lg px-4 py-2 text-sm">12-Day Lead Time</div>
              <div className="bg-white/10 rounded-lg px-4 py-2 text-sm">From &#8377;3,000/part</div>
              <div className="bg-white/10 rounded-lg px-4 py-2 text-sm">Max 2300mm</div>
            </div>
            <Link href="/quote" className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3.5 rounded-lg transition-all shadow-lg text-lg">Get Instant Quote</Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-text-dark mb-8">Available Materials</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'PU Rigid', desc: 'ABS-like properties. Good for functional testing and end-use parts.' },
              { name: 'PU Flexible', desc: 'Rubber-like flexibility. Ideal for gaskets, grips, and overmoulds.' },
              { name: 'PU Clear', desc: 'Transparent material. Great for lenses, light guides, and display covers.' },
              { name: 'ABS-like', desc: 'Mimics injection moulded ABS. High impact resistance.' },
              { name: 'PP-like', desc: 'Simulates polypropylene. Good chemical resistance and hinge properties.' },
              { name: 'Rubber-like', desc: 'Various shore hardnesses available (30A-90A). Excellent for seals.' },
            ].map((m) => (
              <div key={m.name} className="border border-border-light rounded-xl p-6">
                <h3 className="font-bold text-text-dark mb-2">{m.name}</h3>
                <p className="text-sm text-text-muted">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 gradient-cta text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Get Started with Vacuum Casting</h2>
          <p className="text-lg opacity-90 mb-8">Perfect for 1-20 parts per design. Upload your files now.</p>
          <Link href="/quote" className="bg-white text-primary font-semibold px-10 py-4 rounded-lg hover:bg-gray-100 transition-all text-lg inline-block">Get Instant Quote</Link>
        </div>
      </section>
    </div>
  )
}
