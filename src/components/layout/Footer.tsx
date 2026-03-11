import Link from 'next/link'

const capabilities = [
  { name: 'CNC Machining', href: '/services/cnc-machining' },
  { name: '3D Printing', href: '/services/3d-printing' },
  { name: 'Sheet Metal', href: '/services/sheet-metal' },
  { name: 'Injection Moulding', href: '/services/injection-moulding' },
  { name: 'Die Casting', href: '/services/die-casting' },
  { name: 'Vacuum Casting', href: '/services/vacuum-casting' },
  { name: 'Compression Moulding', href: '/services/compression-moulding' },
]

const resources = [
  { name: 'Materials Library', href: '/materials' },
  { name: 'How It Works', href: '/how-it-works' },
  { name: 'Industries', href: '/industries' },
  { name: 'Instant Quoting', href: '/quote' },
  { name: 'FAQ', href: '/about#faq' },
]

const aboutLinks = [
  { name: 'About InfyBuild', href: '/about' },
  { name: 'Contact Us', href: '/contact' },
  { name: 'Become a Partner', href: '/partner/register' },
  { name: 'Quality Standards', href: '/about#quality' },
  { name: 'Privacy Policy', href: '/about#privacy' },
  { name: 'Terms of Service', href: '/about#terms' },
]

const locations = ['Hyderabad (HQ)', 'Mumbai', 'Bangalore', 'Chennai', 'Delhi NCR', 'Ahmedabad']

export default function Footer() {
  return (
    <footer className="bg-secondary text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Col 1 - Capabilities */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">Capabilities</h3>
            <ul className="space-y-2">
              {capabilities.map((c) => (
                <li key={c.name}><Link href={c.href} className="text-sm text-gray-300 hover:text-white transition-colors">{c.name}</Link></li>
              ))}
            </ul>
          </div>

          {/* Col 2 - Resources */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">Resources</h3>
            <ul className="space-y-2">
              {resources.map((r) => (
                <li key={r.name}><Link href={r.href} className="text-sm text-gray-300 hover:text-white transition-colors">{r.name}</Link></li>
              ))}
            </ul>
          </div>

          {/* Col 3 - About */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">Company</h3>
            <ul className="space-y-2">
              {aboutLinks.map((a) => (
                <li key={a.name}><Link href={a.href} className="text-sm text-gray-300 hover:text-white transition-colors">{a.name}</Link></li>
              ))}
            </ul>
          </div>

          {/* Col 4 - Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">Contact Us</h3>
            <div className="space-y-3 text-sm text-gray-300">
              <p className="font-medium text-white">InfyBuild Technologies Pvt. Ltd.</p>
              <p>HITEC City, Madhapur<br />Hyderabad, Telangana 500081</p>
              <p>Email: info@infybuild.in</p>
              <p>Phone: +91 40 1234 5678</p>
              <p className="text-xs text-gray-400">Mon-Sat: 9 AM - 6 PM IST</p>
            </div>
          </div>

          {/* Col 5 - Locations */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">Our Locations</h3>
            <ul className="space-y-2">
              {locations.map((l) => (
                <li key={l} className="text-sm text-gray-300">{l}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Certifications & Payment */}
        <div className="border-t border-gray-700 mt-10 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-4 flex-wrap">
              <span className="text-xs text-gray-400 uppercase tracking-wider">Certifications:</span>
              <span className="bg-accent/20 text-accent-light text-xs px-3 py-1 rounded-full font-medium">ISO 9001:2015</span>
              <span className="bg-blue-900/30 text-blue-300 text-xs px-3 py-1 rounded-full font-medium">MSME Registered</span>
              <span className="bg-orange-900/30 text-orange-300 text-xs px-3 py-1 rounded-full font-medium">Make in India</span>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-xs text-gray-400 uppercase tracking-wider">Payments:</span>
              {['UPI', 'Net Banking', 'NEFT/RTGS', 'Visa', 'Mastercard'].map((p) => (
                <span key={p} className="bg-gray-700 text-xs px-2.5 py-1 rounded font-medium text-gray-300">{p}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Social & Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">IB</span>
              </div>
              <span className="font-bold">InfyBuild</span>
              <span className="text-gray-400 text-sm ml-2">Made with pride in India</span>
            </div>
            <div className="flex items-center gap-4">
              {['LinkedIn', 'Twitter', 'YouTube', 'Instagram'].map((s) => (
                <span key={s} className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-xs text-gray-300 hover:bg-primary hover:text-white transition-colors cursor-pointer">
                  {s[0]}
                </span>
              ))}
            </div>
            <p className="text-xs text-gray-400">&copy; 2024 InfyBuild Technologies Pvt. Ltd. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
