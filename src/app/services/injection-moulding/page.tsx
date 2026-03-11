import Link from 'next/link'

export default function InjectionMouldingPage() {
  return (
    <div>
      <section className="gradient-hero text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <div className="text-sm text-primary font-semibold mb-3">MANUFACTURING SERVICE</div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Injection Moulding Services</h1>
            <p className="text-lg text-gray-300 mb-6">High-volume plastic part production with class 101-105 moulds. From 50 to 1,000,000+ parts. ISO 9001:2015 certified. Pan-India delivery.</p>
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="bg-white/10 rounded-lg px-4 py-2 text-sm">38-Day Lead Time</div>
              <div className="bg-white/10 rounded-lg px-4 py-2 text-sm">From &#8377;50,000 tooling</div>
              <div className="bg-white/10 rounded-lg px-4 py-2 text-sm">ISO 9001:2015</div>
            </div>
            <Link href="/quote" className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3.5 rounded-lg transition-all shadow-lg text-lg">Get Instant Quote</Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-text-dark mb-8">Mould Classes</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { cls: 'Class 105', vol: '< 500 parts', desc: 'Prototype moulds. Aluminium or soft steel. Fastest turnaround.', price: 'From &#8377;50,000' },
              { cls: 'Class 104', vol: '< 100,000 parts', desc: 'Low-volume production. Pre-hardened steel. Good for test runs.', price: 'From &#8377;1,50,000' },
              { cls: 'Class 103', vol: '< 500,000 parts', desc: 'Medium production. Hardened steel. Multi-cavity available.', price: 'From &#8377;3,00,000' },
              { cls: 'Class 102', vol: '< 1,000,000 parts', desc: 'High production. Fully hardened steel. Complex geometries.', price: 'From &#8377;5,00,000' },
              { cls: 'Class 101', vol: '1,000,000+ parts', desc: 'Highest quality. Hardened premium steel. Maximum lifespan.', price: 'Custom pricing' },
            ].map((m) => (
              <div key={m.cls} className="border border-border-light rounded-xl p-6 card-hover">
                <h3 className="text-lg font-bold text-primary mb-1">{m.cls}</h3>
                <p className="text-sm font-medium text-text-dark mb-2">{m.vol}</p>
                <p className="text-sm text-text-muted mb-3">{m.desc}</p>
                <p className="text-sm font-semibold text-text-dark" dangerouslySetInnerHTML={{ __html: m.price }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 gradient-cta text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Get Started with Injection Moulding</h2>
          <p className="text-lg opacity-90 mb-8">Upload your design files and receive tooling and part pricing</p>
          <Link href="/quote" className="bg-white text-primary font-semibold px-10 py-4 rounded-lg hover:bg-gray-100 transition-all text-lg inline-block">Get Instant Quote</Link>
        </div>
      </section>
    </div>
  )
}
