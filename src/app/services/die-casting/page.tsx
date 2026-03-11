import Link from 'next/link'

export default function DieCastingPage() {
  return (
    <div>
      <section className="gradient-hero text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <div className="text-sm text-primary font-semibold mb-3">MANUFACTURING SERVICE</div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Die Casting Services</h1>
            <p className="text-lg text-gray-300 mb-6">Aluminium and zinc alloy casting for complex metal parts. Hot and cold chamber processes. Tolerance &#177;0.076mm. Pan-India delivery.</p>
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="bg-white/10 rounded-lg px-4 py-2 text-sm">15-Day Lead Time</div>
              <div className="bg-white/10 rounded-lg px-4 py-2 text-sm">From &#8377;2,000/part</div>
              <div className="bg-white/10 rounded-lg px-4 py-2 text-sm">ISO 9001:2015</div>
            </div>
            <Link href="/quote" className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3.5 rounded-lg transition-all shadow-lg text-lg">Get Instant Quote</Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-text-dark mb-8">Materials</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { name: 'Aluminium A380', props: 'Most common die casting alloy. Good fluidity and pressure tightness.' },
              { name: 'Aluminium A360', props: 'Higher corrosion resistance. Better elongation properties.' },
              { name: 'Zamak 3', props: 'Zinc alloy with excellent castability. High impact strength.' },
              { name: 'Zamak 5', props: 'Higher strength than Zamak 3. Good for structural parts.' },
            ].map((m) => (
              <div key={m.name} className="border border-border-light rounded-xl p-6">
                <h3 className="font-bold text-text-dark mb-2">{m.name}</h3>
                <p className="text-sm text-text-muted">{m.props}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 gradient-cta text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Get Started with Die Casting</h2>
          <p className="text-lg opacity-90 mb-8">Upload your design files and receive an instant quote</p>
          <Link href="/quote" className="bg-white text-primary font-semibold px-10 py-4 rounded-lg hover:bg-gray-100 transition-all text-lg inline-block">Get Instant Quote</Link>
        </div>
      </section>
    </div>
  )
}
