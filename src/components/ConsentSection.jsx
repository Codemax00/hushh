// "Consent is the New Cookie" — dark section for brands
// Dark navy/teal gradient bg, serif heading, two CTA buttons

export default function ConsentSection() {
  return (
    <section id="consent" className="consent-bg py-24 md:py-32 px-6">
      <div className="max-w-5xl mx-auto text-center">
        {/* Eyebrow */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
          style={{
            background: 'rgba(212,175,55,0.1)',
            border: '1px solid rgba(212,175,55,0.25)',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full pulse-dot" style={{ background: '#D4AF37' }} />
          <span className="text-xs uppercase tracking-widest font-sans font-semibold text-gold">
            For Brands
          </span>
        </div>

        {/* Heading */}
        <h2 className="font-serif mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', lineHeight: 1.1 }}>
          <span className="font-bold text-white block">Consent is the</span>
          <span className="italic font-medium block" style={{ color: '#D4AF37' }}>New Cookie.</span>
        </h2>

        {/* Body */}
        <p className="font-sans text-white/55 text-lg leading-relaxed mb-12 max-w-2xl mx-auto">
          Hushh helps brands engage users with trust-first intelligence. Personal data agents become your best sales reps — always aligned with customer needs.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap justify-center gap-5">
          <a
            href="https://hushh.ai/contact-us"
            target="_blank"
            rel="noopener noreferrer"
            className="relative overflow-hidden btn-shimmer inline-flex items-center gap-2 px-8 py-4 rounded-lg font-sans font-semibold text-sm text-hushh-text tracking-wide"
            style={{ background: 'linear-gradient(135deg,#D4AF37,#A88820)' }}
            id="consent-partner-btn"
          >
            Become a Partner
          </a>
          <a
            href="https://hushh.ai/demoBookingPage"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-sans font-semibold text-sm text-white tracking-wide border border-white/20 hover:border-gold/50 transition-colors duration-300"
            id="consent-demo-btn"
          >
            Book a Demo →
          </a>
        </div>

        {/* Trust stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16 pt-16 border-t border-white/8">
          {[
            { label: 'Data Points Managed', value: '2.8M+' },
            { label: 'Consent Events / Day', value: '140K+' },
            { label: 'Partner Brands', value: '320+' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-serif text-4xl font-bold text-white mb-1" style={{ color: '#D4AF37' }}>
                {stat.value}
              </p>
              <p className="font-sans text-sm text-white/40">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
