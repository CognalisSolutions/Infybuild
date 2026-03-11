import Link from 'next/link'

const technologies = [
  { name: 'MJF (Multi Jet Fusion)', lead: '5 days', volume: '380×284×380mm', use: 'Functional prototypes, end-use parts', price: 'From ₹200/part', materials: 'PA12, PA11, TPU' },
  { name: 'SLS (Selective Laser Sintering)', lead: '5 days', volume: '700×380×580mm', use: 'Complex geometries, living hinges', price: 'From ₹300/part', materials: 'PA12, PA11, glass-filled Nylon' },
  { name: 'FDM (Fused Deposition)', lead: '3 days', volume: '900×600×900mm', use: 'Large prototypes, jigs & fixtures', price: 'From ₹150/part', materials: 'ABS, PLA, PETG, Nylon, PC, ULTEM' },
  { name: 'SLA (Stereolithography)', lead: '4 days', volume: '335×200×300mm', use: 'High detail, smooth surfaces', price: 'From ₹250/part', materials: 'Standard, Tough, Flexible, Clear resins' },
  { name: 'DMLS (Direct Metal Laser Sintering)', lead: '10 days', volume: '250×250×325mm', use: 'Metal functional parts, aerospace', price: 'From ₹2,000/part', materials: 'AlSi10Mg, SS 316L, Ti6Al4V, Inconel 718' },
  { name: 'Carbon DLS', lead: '5 days', volume: '189×118×326mm', use: 'Production-grade elastomers', price: 'From ₹500/part', materials: 'RPU, EPU, CE, FPU' },
  { name: 'PolyJet', lead: '4 days', volume: '490×390×200mm', use: 'Multi-material, full-color prototypes', price: 'From ₹400/part', materials: 'Vero, Agilus, Digital ABS' },
]

const postProcessing = ['Bead Blasting', 'Tumbling', 'Vapor Smoothing', 'Dyeing (black, blue, red)', 'Spray Painting', 'Clear Coating', 'Metal Plating', 'Inserts & Tapping']

export default function PrintingPage() {
  return (
    <div>
      <section className="gradient-hero text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <div className="text-sm text-primary font-semibold mb-3">MANUFACTURING SERVICE</div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">3D Printing Services</h1>
            <p className="text-lg text-gray-300 mb-6">7 industrial 3D printing technologies. 50+ plastics, elastomers, and metals. From rapid prototypes to production runs. As fast as 3 days.</p>
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="bg-white/10 rounded-lg px-4 py-2 text-sm">⚡ 3-Day Express</div>
              <div className="bg-white/10 rounded-lg px-4 py-2 text-sm">🖨️ 7 Technologies</div>
              <div className="bg-white/10 rounded-lg px-4 py-2 text-sm">🔬 50+ Materials</div>
              <div className="bg-white/10 rounded-lg px-4 py-2 text-sm">💰 From ₹150/part</div>
            </div>
            <Link href="/quote" className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3.5 rounded-lg transition-all shadow-lg text-lg">Get Instant Quote</Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-text-dark mb-8">3D Printing Technologies</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technologies.map((t) => (
              <div key={t.name} className="border border-border-light rounded-xl p-6 card-hover">
                <h3 className="text-lg font-bold text-text-dark mb-3">{t.name}</h3>
                <div className="space-y-2 text-sm mb-4">
                  <p><span className="text-text-muted">Lead time:</span> <span className="font-medium text-text-dark">{t.lead}</span></p>
                  <p><span className="text-text-muted">Build volume:</span> <span className="font-medium text-text-dark">{t.volume}</span></p>
                  <p><span className="text-text-muted">Best for:</span> <span className="font-medium text-text-dark">{t.use}</span></p>
                  <p><span className="text-text-muted">Materials:</span> <span className="font-medium text-text-dark">{t.materials}</span></p>
                </div>
                <p className="text-primary font-bold mb-4">{t.price}</p>
                <Link href="/quote" className="text-sm bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition-colors font-medium">Get Quote</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-bg-light">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-text-dark mb-8">Post-Processing Options</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {postProcessing.map((p) => (
              <div key={p} className="bg-white border border-border-light rounded-lg px-4 py-3 text-sm font-medium text-text-dark text-center">{p}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 gradient-cta text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Start 3D Printing Today</h2>
          <p className="text-lg opacity-90 mb-8">Upload your STL or STEP files and get instant pricing</p>
          <Link href="/quote" className="bg-white text-primary font-semibold px-10 py-4 rounded-lg hover:bg-gray-100 transition-all text-lg inline-block">Get Instant Quote</Link>
        </div>
      </section>
    </div>
  )
}
