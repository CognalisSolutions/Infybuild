import Link from 'next/link'

const offices = [
  { city: 'Hyderabad (HQ)', address: 'HITEC City, Madhapur, Telangana 500081' },
  { city: 'Mumbai', address: 'Andheri East, Maharashtra 400069' },
  { city: 'Bangalore', address: 'Whitefield, Karnataka 560066' },
  { city: 'Chennai', address: 'Guindy, Tamil Nadu 600032' },
  { city: 'Delhi NCR', address: 'Sector 62, Noida, UP 201309' },
  { city: 'Ahmedabad', address: 'SG Highway, Gujarat 380054' },
]

export default function AboutPage() {
  return (
    <div>
      <section className="gradient-hero text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About InfyBuild</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">Democratizing manufacturing in India. Making custom part production accessible, affordable, and reliable for every engineer and business.</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-text-dark mb-4">Our Mission</h2>
              <p className="text-text-muted mb-4">InfyBuild was founded with a singular mission: to transform how India manufactures. We believe every engineer, startup, and enterprise should have access to world-class manufacturing capabilities without the traditional barriers of high minimums, long lead times, and opaque pricing.</p>
              <p className="text-text-muted mb-4">By connecting India&apos;s vast network of skilled manufacturers with customers through technology, we&apos;re building the backbone of the Make in India initiative — one precision part at a time.</p>
              <div className="flex gap-3 mt-6">
                <span className="bg-primary-50 text-primary text-sm px-4 py-2 rounded-full font-medium">Make in India</span>
                <span className="bg-accent-50 text-accent text-sm px-4 py-2 rounded-full font-medium">ISO 9001:2015</span>
                <span className="bg-blue-50 text-blue-700 text-sm px-4 py-2 rounded-full font-medium">MSME Certified</span>
              </div>
            </div>
            <div className="bg-bg-light rounded-2xl p-12 flex items-center justify-center"><div className="text-8xl">🏗️</div></div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-bg-light">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-text-dark mb-8 text-center">InfyBuild by the Numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { val: '25,000+', label: 'Customers Served' },
              { val: '2,000+', label: 'Manufacturing Partners' },
              { val: '50M+', label: 'Parts Delivered' },
              { val: '28', label: 'States Covered' },
              { val: '16+', label: 'Processes Available' },
              { val: '100+', label: 'Materials Offered' },
              { val: '99.2%', label: 'Quality Rate' },
              { val: '4.8/5', label: 'Customer Rating' },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-xl border border-border-light p-6 text-center">
                <p className="text-2xl font-extrabold text-primary">{s.val}</p>
                <p className="text-sm text-text-muted mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-text-dark mb-8 text-center">Our Offices</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {offices.map((o) => (
              <div key={o.city} className="border border-border-light rounded-xl p-6 text-center">
                <span className="text-3xl block mb-3">📍</span>
                <h3 className="font-bold text-text-dark mb-1">{o.city}</h3>
                <p className="text-sm text-text-muted">{o.address}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 gradient-cta text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Join the InfyBuild Revolution</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/quote" className="bg-white text-primary font-semibold px-8 py-3 rounded-lg">Get a Quote</Link>
            <Link href="/partner/register" className="border-2 border-white text-white font-semibold px-8 py-3 rounded-lg hover:bg-white/10">Become a Partner</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
