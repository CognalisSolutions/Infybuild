import Link from 'next/link'

const industries = [
  { icon: '✈️', name: 'Aerospace & Defence', desc: 'Flight-critical components with AS9100 traceability. CNC machined brackets, housings, structural parts in titanium, aluminium, and steel. DRDO and HAL supply chain ready.', processes: ['CNC Machining', '3D Printing (DMLS)', 'Sheet Metal'] },
  { icon: '🚗', name: 'Automotive', desc: 'From prototyping to production tooling. Engine components, chassis parts, interior fittings. Support for Tata, Mahindra, and tier-1 supplier requirements.', processes: ['CNC Machining', 'Injection Moulding', 'Die Casting'] },
  { icon: '📱', name: 'Electronics', desc: 'Enclosures, heat sinks, connectors, and PCB housings. Precision machining for semiconductor and consumer electronics industries.', processes: ['CNC Machining', 'Sheet Metal', '3D Printing'] },
  { icon: '⚡', name: 'Energy', desc: 'Parts for solar, wind, oil & gas sectors. High-strength components for turbines, generators, and power distribution equipment.', processes: ['CNC Machining', 'Sheet Metal', 'Compression Moulding'] },
  { icon: '🏗️', name: 'Engineering', desc: 'General engineering components, fixtures, jigs, and tooling. Custom machine parts with tight tolerances for industrial applications.', processes: ['CNC Machining', 'Sheet Metal', 'Die Casting'] },
  { icon: '🏥', name: 'Medical', desc: 'ISO 13485 compliant manufacturing for surgical instruments, implant components, diagnostic device parts. Biocompatible materials available.', processes: ['CNC Machining', '3D Printing', 'Injection Moulding'] },
  { icon: '🤖', name: 'Robotics & Automation', desc: 'Custom robot components, gripper parts, sensor mounts, structural frames. Rapid prototyping for R&D teams across IITs and startups.', processes: ['CNC Machining', '3D Printing', 'Sheet Metal'] },
  { icon: '🛒', name: 'Consumer Products', desc: 'Product housings, functional prototypes, production moulds. From concept to market-ready products with comprehensive manufacturing support.', processes: ['Injection Moulding', '3D Printing', 'Vacuum Casting'] },
  { icon: '🎓', name: 'Education & Research', desc: 'Special pricing for universities, IITs, IIITs, and research labs. Prototype parts for final year projects, PhD research, and lab equipment.', processes: ['3D Printing', 'CNC Machining', 'Sheet Metal'] },
  { icon: '🧵', name: 'Textiles & Apparel', desc: 'Machinery components, loom parts, spinning equipment spares. Custom tooling for the textile manufacturing industry.', processes: ['CNC Machining', 'Sheet Metal', 'Die Casting'] },
]

export default function IndustriesPage() {
  return (
    <div>
      <section className="gradient-hero text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Industries We Serve</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">Custom manufacturing solutions tailored for every sector across India. From aerospace to textiles, we deliver precision parts for all industries.</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 space-y-8">
          {industries.map((ind, i) => (
            <div key={ind.name} className={`flex flex-col ${i % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-8 p-8 rounded-2xl border border-border-light card-hover`}>
              <div className="flex-shrink-0 w-24 h-24 bg-bg-light rounded-2xl flex items-center justify-center text-5xl">{ind.icon}</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-text-dark mb-2">{ind.name}</h3>
                <p className="text-text-muted mb-4">{ind.desc}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {ind.processes.map((p) => (
                    <span key={p} className="bg-primary-50 text-primary text-xs px-3 py-1 rounded-full font-medium">{p}</span>
                  ))}
                </div>
                <Link href="/quote" className="text-sm bg-primary text-white px-5 py-2 rounded-lg hover:bg-primary-dark transition-colors font-medium inline-block">Get Quote for {ind.name}</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 gradient-cta text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Your Industry Not Listed?</h2>
          <p className="text-lg opacity-90 mb-8">We serve all manufacturing sectors. Contact us for custom solutions.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/quote" className="bg-white text-primary font-semibold px-8 py-3 rounded-lg">Get a Quote</Link>
            <Link href="/contact" className="border-2 border-white text-white font-semibold px-8 py-3 rounded-lg hover:bg-white/10">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
