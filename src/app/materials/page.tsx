'use client'
import { useState } from 'react'
import Link from 'next/link'

const allMaterials = [
  { name: 'Aluminium 6061', cat: 'Metals', props: 'Lightweight, corrosion resistant, good machinability', processes: ['CNC','Sheet Metal'], tensile: '310 MPa', density: '2.70 g/cm³', apps: 'Structural parts, brackets, housings' },
  { name: 'Aluminium 7075', cat: 'Metals', props: 'High strength, aerospace grade', processes: ['CNC'], tensile: '572 MPa', density: '2.81 g/cm³', apps: 'Aerospace, automotive, high-stress parts' },
  { name: 'Steel 1018', cat: 'Metals', props: 'Low carbon, good weldability', processes: ['CNC','Sheet Metal'], tensile: '440 MPa', density: '7.87 g/cm³', apps: 'Shafts, pins, general components' },
  { name: 'Steel 4140', cat: 'Metals', props: 'High tensile, heat treatable', processes: ['CNC'], tensile: '655 MPa', density: '7.85 g/cm³', apps: 'Gears, axles, high-strength parts' },
  { name: 'Stainless Steel 304', cat: 'Metals', props: 'Corrosion resistant, food grade', processes: ['CNC','Sheet Metal'], tensile: '515 MPa', density: '8.00 g/cm³', apps: 'Food equipment, medical, marine' },
  { name: 'Stainless Steel 316', cat: 'Metals', props: 'Marine grade, chemical resistant', processes: ['CNC','Sheet Metal'], tensile: '485 MPa', density: '8.00 g/cm³', apps: 'Chemical processing, marine, medical' },
  { name: 'Brass C360', cat: 'Metals', props: 'Excellent machinability, decorative', processes: ['CNC'], tensile: '385 MPa', density: '8.50 g/cm³', apps: 'Fittings, valves, decorative parts' },
  { name: 'Copper C110', cat: 'Metals', props: 'High conductivity, ductile', processes: ['CNC','Sheet Metal'], tensile: '220 MPa', density: '8.94 g/cm³', apps: 'Electrical, heat exchangers' },
  { name: 'Titanium Grade 5', cat: 'Metals', props: 'Extreme strength-to-weight ratio', processes: ['CNC','3D Printing'], tensile: '950 MPa', density: '4.43 g/cm³', apps: 'Aerospace, medical implants' },
  { name: 'ABS', cat: 'Plastics', props: 'Impact resistant, common engineering plastic', processes: ['CNC','3D Printing','Injection'], tensile: '40 MPa', density: '1.04 g/cm³', apps: 'Housings, enclosures, prototypes' },
  { name: 'Nylon PA6', cat: 'Plastics', props: 'Wear resistant, flexible, tough', processes: ['CNC','3D Printing','Injection'], tensile: '70 MPa', density: '1.13 g/cm³', apps: 'Gears, bearings, bushings' },
  { name: 'PA12 (SLS/MJF)', cat: 'Plastics', props: 'Excellent detail, good mechanical', processes: ['3D Printing'], tensile: '48 MPa', density: '1.01 g/cm³', apps: 'Functional prototypes, end-use' },
  { name: 'PEEK', cat: 'Plastics', props: 'High temp (260°C), chemical resistant', processes: ['CNC','3D Printing'], tensile: '100 MPa', density: '1.31 g/cm³', apps: 'Aerospace, medical, semiconductor' },
  { name: 'POM (Delrin)', cat: 'Plastics', props: 'Low friction, high stiffness', processes: ['CNC','Injection'], tensile: '65 MPa', density: '1.41 g/cm³', apps: 'Gears, precision parts, slides' },
  { name: 'Polycarbonate', cat: 'Plastics', props: 'Transparent, impact proof', processes: ['CNC','Injection','3D Printing'], tensile: '55 MPa', density: '1.20 g/cm³', apps: 'Lenses, guards, enclosures' },
  { name: 'PTFE (Teflon)', cat: 'Plastics', props: 'Non-stick, chemical inert', processes: ['CNC'], tensile: '20 MPa', density: '2.15 g/cm³', apps: 'Seals, gaskets, insulators' },
  { name: 'TPU', cat: 'Elastomers', props: 'Flexible, abrasion resistant', processes: ['3D Printing','Injection'], tensile: '30 MPa', density: '1.21 g/cm³', apps: 'Grips, bumpers, seals' },
  { name: 'Silicone', cat: 'Elastomers', props: 'High temp, biocompatible', processes: ['Compression'], tensile: '7 MPa', density: '1.10 g/cm³', apps: 'Gaskets, medical, food grade' },
  { name: 'Natural Rubber', cat: 'Elastomers', props: 'High elasticity, tear resistant', processes: ['Compression'], tensile: '25 MPa', density: '0.92 g/cm³', apps: 'Vibration dampers, bushings' },
  { name: 'Carbon Fiber Composite', cat: 'Composites', props: 'Ultra high strength-to-weight', processes: ['CNC','3D Printing'], tensile: '600 MPa', density: '1.55 g/cm³', apps: 'Drones, racing, aerospace' },
]

export default function MaterialsPage() {
  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('All')

  const categories = ['All', 'Metals', 'Plastics', 'Elastomers', 'Composites']
  const filtered = allMaterials.filter((m) => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.props.toLowerCase().includes(search.toLowerCase())
    const matchCat = catFilter === 'All' || m.cat === catFilter
    return matchSearch && matchCat
  })

  return (
    <div>
      <section className="gradient-hero text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Materials Library</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">100+ materials available across metals, plastics, elastomers, and composites. Find the perfect material for your application.</p>
        </div>
      </section>

      <section className="py-8 bg-white border-b border-border-light sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row gap-4">
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search materials..."
            className="flex-1 px-4 py-2.5 rounded-lg border border-border-light focus:outline-none focus:border-primary text-sm" />
          <div className="flex gap-2">
            {categories.map((c) => (
              <button key={c} onClick={() => setCatFilter(c)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${catFilter === c ? 'bg-primary text-white' : 'bg-bg-light text-text-muted hover:bg-primary-50'}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-sm text-text-muted mb-4">{filtered.length} materials found</p>
          <div className="grid gap-4">
            {filtered.map((m) => (
              <div key={m.name} className="border border-border-light rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-text-dark">{m.name}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${m.cat === 'Metals' ? 'bg-blue-50 text-blue-700' : m.cat === 'Plastics' ? 'bg-green-50 text-green-700' : m.cat === 'Elastomers' ? 'bg-purple-50 text-purple-700' : 'bg-orange-50 text-orange-700'}`}>{m.cat}</span>
                    </div>
                    <p className="text-sm text-text-muted mb-2">{m.props}</p>
                    <p className="text-xs text-text-light"><strong>Applications:</strong> {m.apps}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-sm">
                    <div className="text-center"><p className="font-bold text-text-dark">{m.tensile}</p><p className="text-xs text-text-muted">Tensile</p></div>
                    <div className="text-center"><p className="font-bold text-text-dark">{m.density}</p><p className="text-xs text-text-muted">Density</p></div>
                    <div className="flex flex-wrap gap-1">
                      {m.processes.map((p) => <span key={p} className="bg-primary-50 text-primary text-xs px-2 py-0.5 rounded-full">{p}</span>)}
                    </div>
                    <Link href="/quote" className="bg-primary text-white text-xs px-4 py-2 rounded-lg hover:bg-primary-dark font-medium whitespace-nowrap">Get Quote</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
