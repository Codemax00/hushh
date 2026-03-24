// Hero Section — "Your Data. Your Business."
// Exact replica: warm white bg, large serif heading with italic second line,
// body copy, two CTA buttons, and a preview card at the bottom

function HeroCard() {
  return (
    <div
      className="rounded-2xl overflow-hidden shadow-lg border border-black/6"
      style={{ background: '#fff' }}
    >
      {/* Header bar */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-black/6">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ background: 'linear-gradient(135deg,#D4AF37,#A88820)' }}
        >
          <svg viewBox="0 0 20 20" width="16" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round">
            <path d="M10 2a3 3 0 100 6 3 3 0 000-6zM4 16a6 6 0 0112 0" />
          </svg>
        </div>
        <div>
          <p className="text-xs font-semibold font-sans text-hushh-text">Hushh Agent</p>
          <p className="text-xs text-hushh-muted font-sans">Personal Data Intelligence</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-green-400 pulse-dot" />
          <span className="text-xs text-hushh-muted font-sans">Live</span>
        </div>
      </div>

      {/* Content */}
      <div className="px-5 py-5">
        <div className="flex items-start gap-3 mb-4">
          {/* Avatar */}
          <div className="w-8 h-8 rounded-full bg-hushh-card flex items-center justify-center flex-shrink-0">
            <svg viewBox="0 0 20 20" width="14" fill="none" stroke="#D4AF37" strokeWidth="1.8" strokeLinecap="round">
              <path d="M10 2a3 3 0 100 6 3 3 0 000-6zM4 16a6 6 0 0112 0" />
            </svg>
          </div>
          <div className="flex-1 bg-hushh-card rounded-xl px-4 py-3">
            <p className="text-xs font-sans text-hushh-muted mb-1">You</p>
            <p className="text-sm font-sans text-hushh-text">Find me the best cashback credit card for travel.</p>
          </div>
        </div>

        {/* Agent response */}
        <div className="flex items-start gap-3">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg,#D4AF37,#A88820)' }}
          >
            <span className="text-white font-serif font-bold text-xs">H</span>
          </div>
          <div className="flex-1">
            <p className="text-xs font-sans text-hushh-muted mb-1">Hushh Agent</p>
            <div className="bg-hushh-dark rounded-xl px-4 py-3">
              <p className="text-sm font-sans text-white/90 leading-relaxed">
                Based on your spending, <span style={{ color: '#D4AF37' }}>Chase Sapphire Preferred</span> offers
                5x points on travel. I've already checked <span style={{ color: '#D4AF37' }}>3 verified offers</span> with your consent. No data shared externally.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom trust bar */}
      <div className="flex items-center gap-3 px-5 py-3 border-t border-black/6 bg-hushh-bg/40">
        {[
          { label: 'Encrypted', icon: '🔒' },
          { label: 'Consent Active', icon: '✓' },
          { label: 'Zero Data Shared', icon: '⚿' },
        ].map((t) => (
          <span key={t.label} className="text-xs font-sans text-hushh-muted flex items-center gap-1">
            <span>{t.icon}</span>{t.label}
          </span>
        ))}
      </div>
    </div>
  )
}

// Lock / encrypted hub card (visible in scroll view)
function EncryptedHubCard() {
  return (
    <div className="rounded-2xl border border-black/8 bg-white shadow-sm p-10 flex flex-col items-center justify-center gap-3">
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center"
        style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.25)' }}
      >
        <svg viewBox="0 0 32 32" width="30" fill="none" stroke="#D4AF37" strokeWidth="1.6" strokeLinecap="round">
          <rect x="6" y="14" width="20" height="14" rx="3" />
          <path d="M11 14v-5a5 5 0 0110 0v5" />
        </svg>
      </div>
      <p className="text-xs uppercase tracking-widest font-sans text-hushh-muted font-medium">Encrypted Hub</p>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="hero" className="bg-hushh-bg pt-16 pb-8 md:pt-24 md:pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left — text */}
          <div>
            {/* Eyebrow pill */}
            <div className="inline-flex items-center gap-2 mb-8">
              <span
                className="w-2 h-2 rounded-full"
                style={{ background: '#D4AF37' }}
              />
              <span className="text-xs uppercase tracking-widest font-sans font-semibold text-hushh-text">
                Personal AI Ecosystem
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-serif mb-6" style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)', lineHeight: 1.05 }}>
              <span className="font-bold text-hushh-text block">Your Data.</span>
              <span className="italic font-medium text-hushh-text block" style={{ color: '#3d3d3d' }}>Your Business.</span>
            </h1>

            {/* Body */}
            <p className="font-sans text-hushh-muted text-lg leading-relaxed mb-10 max-w-xl">
              Meet the world's first personal data agent platform — built with trust, privacy, and power at the core. Automate your digital life with consent-first AI designed to work for you.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <a
                href="#products"
                className="relative overflow-hidden inline-flex items-center gap-2 btn-shimmer px-7 py-4 rounded-lg font-sans font-semibold text-sm text-hushh-text tracking-wide"
                style={{ background: 'linear-gradient(135deg,#D4AF37 0%,#A88820 100%)' }}
                id="hero-start-btn"
              >
                START WITH YOUR AGENT <span>→</span>
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-lg font-sans font-semibold text-sm text-hushh-text tracking-wide border-2 border-hushh-text hover:bg-hushh-text hover:text-white transition-colors duration-300"
                id="hero-download-btn"
              >
                DOWNLOAD THE APP
              </a>
            </div>
          </div>

          {/* Right — agent chat card */}
          <div className="relative float" style={{ animationDelay: '0.3s' }}>
            <HeroCard />
          </div>
        </div>

        {/* Secure by design card preview */}
        <div className="mt-12 rounded-2xl border border-black/6 bg-white/60 p-6 flex items-center gap-5 shadow-sm card-lift">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.2)' }}
          >
            <svg viewBox="0 0 24 24" width="22" fill="none" stroke="#D4AF37" strokeWidth="1.6" strokeLinecap="round">
              <path d="M12 2l7 3v6c0 5-3.5 9-7 10C8.5 20 5 16 5 11V5l7-3z" />
            </svg>
          </div>
          <div>
            <p className="font-serif text-lg font-semibold text-hushh-text">Secure by Design</p>
            <p className="text-sm font-sans text-hushh-muted">+ Consent at Every Step</p>
          </div>
          <div className="ml-auto flex gap-6 text-xs font-sans text-hushh-muted">
            <span>Every digital interaction begins with absolute consent. Built to protect — not exploit.</span>
          </div>
        </div>
      </div>
    </section>
  )
}
