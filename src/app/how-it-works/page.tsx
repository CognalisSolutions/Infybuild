import Link from 'next/link'

const steps = [
  { num: '01', icon: '📁', title: 'Upload Your CAD Files', desc: 'Upload your 3D models (STEP, STL, IGES, OBJ, 3MF) or 2D drawings (DXF, DWG, PDF). Upload multiple files at once for a combined quote. Our system analyzes your design instantly.', features: ['Drag & drop interface', 'Support for 10+ file formats', 'Up to 50MB per file', 'Multiple parts in one upload'] },
  { num: '02', icon: '⚙️', title: 'Choose Process & Material', desc: 'Select from 16+ manufacturing processes including CNC, 3D printing, sheet metal, and injection moulding. Pick from 100+ materials — metals, plastics, composites. Get instant DFM feedback.', features: ['16+ manufacturing processes', '100+ materials available', 'Instant DFM feedback', 'Surface finish options'] },
  { num: '03', icon: '💳', title: 'Order & Pay Securely', desc: 'Review your quote with detailed pricing breakdown including GST. Place your order and pay securely via UPI, Net Banking, NEFT/RTGS, or credit/debit cards. Your order is assigned to the best-matched manufacturer.', features: ['Transparent pricing in ₹', 'GST invoice included', 'Multiple payment options', 'Secure payment gateway'] },
  { num: '04', icon: '📦', title: 'Receive Quality Parts', desc: 'Your parts are manufactured by verified ISO-certified partners. Every part undergoes quality inspection. Track your order in real-time. Delivered to your doorstep across India.', features: ['Real-time order tracking', 'Quality inspection reports', 'Pan-India delivery', 'As fast as 5 business days'] },
]

export default function HowItWorksPage() {
  return (
    <div>
      <section className="gradient-hero text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">How InfyBuild Works</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">From upload to delivery in 4 simple steps. Get custom manufactured parts with unprecedented speed and quality.</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 space-y-20">
          {steps.map((step, i) => (
            <div key={step.num} className={`flex flex-col ${i % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12`}>
              <div className="flex-1">
                <div className="text-6xl font-extrabold text-primary/10 mb-2">{step.num}</div>
                <div className="text-4xl mb-4">{step.icon}</div>
                <h2 className="text-2xl font-bold text-text-dark mb-3">{step.title}</h2>
                <p className="text-text-muted mb-6">{step.desc}</p>
                <ul className="space-y-2">
                  {step.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm"><span className="text-accent">✓</span><span className="text-text-body">{f}</span></li>
                  ))}
                </ul>
              </div>
              <div className="flex-1 bg-bg-light rounded-2xl p-12 flex items-center justify-center">
                <div className="text-8xl">{step.icon}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-bg-light">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-text-dark mb-8 text-center">Platform Features</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: '⚡', title: 'Instant Quoting Engine (IQ)', desc: 'AI-powered pricing engine delivers accurate quotes in under 60 seconds. No waiting for manual quotes.' },
              { icon: '🔍', title: 'DFM Feedback', desc: 'Get automated Design for Manufacturing feedback to optimize your parts for production.' },
              { icon: '📊', title: 'Real-time Tracking', desc: 'Track every order from confirmation through production, quality check, shipping, and delivery.' },
              { icon: '🔒', title: 'Secure Uploads', desc: 'Your intellectual property is protected with enterprise-grade encryption and NDAs.' },
              { icon: '📱', title: 'Mobile Dashboard', desc: 'Manage your orders and quotes from anywhere with our mobile-responsive dashboard.' },
              { icon: '🤝', title: 'Dedicated Support', desc: 'Engineering support team available Mon-Sat. Assistance with design optimization and material selection.' },
            ].map((f) => (
              <div key={f.title} className="bg-white rounded-xl border border-border-light p-6">
                <span className="text-3xl mb-3 block">{f.icon}</span>
                <h3 className="font-bold text-text-dark mb-2">{f.title}</h3>
                <p className="text-sm text-text-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 gradient-cta text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg opacity-90 mb-8">Upload your first CAD file and experience the InfyBuild difference</p>
          <Link href="/quote" className="bg-white text-primary font-semibold px-10 py-4 rounded-lg hover:bg-gray-100 transition-all text-lg inline-block">Get Your First Quote</Link>
        </div>
      </section>
    </div>
  )
}
