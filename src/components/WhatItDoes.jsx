// "What it Does" section — "Your Agent. Your World. Seamlessly Synced."
// 2x2 grid of feature cards: warm white bg, gold icons, Serif headings

const features = [
  {
    title: 'Unified Data View',
    desc: 'See connections brands use—like linking your midnight coffee runs to your insurance risk profile.',
    icon: (
      <svg viewBox="0 0 24 24" width="24" fill="none" stroke="#D4AF37" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    bg: 'rgba(212,175,55,0.08)',
  },
  {
    title: 'Privacy-First Integrations',
    desc: 'Consent-aware personal API for every app',
    icon: (
      <svg viewBox="0 0 24 24" width="24" fill="none" stroke="#D4AF37" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l7 3v6c0 5-3.5 9-7 10C8.5 20 5 16 5 11V5l7-3z" />
      </svg>
    ),
    bg: 'rgba(212,175,55,0.08)',
  },
  {
    title: 'Personal Prediction Cards',
    desc: 'Know what brands know—like predicting you’ll need size M Nike shoes before you even look.',
    icon: (
      <svg viewBox="0 0 24 24" width="24" fill="none" stroke="#D4AF37" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 01-8 0" />
      </svg>
    ),
    bg: 'rgba(212,175,55,0.08)',
  },
  {
    title: 'Automated Business Workflows',
    desc: 'Automate business tasks without handing over your life',
    icon: (
      <svg viewBox="0 0 24 24" width="24" fill="none" stroke="#D4AF37" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
    bg: 'rgba(212,175,55,0.08)',
  },
]

// Encrypted hub middle card (from screenshot)
function EncryptedHub() {
  return (
    <div className="rounded-2xl border border-black/6 bg-white/80 p-12 flex flex-col items-center justify-center gap-4 shadow-sm">
      <div
        className="w-20 h-20 rounded-2xl flex items-center justify-center"
        style={{ background: 'rgba(212,175,55,0.08)', border: '1px solid rgba(212,175,55,0.2)' }}
      >
        <svg viewBox="0 0 40 40" width="40" fill="none" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round">
          <rect x="8" y="18" width="24" height="18" rx="3" />
          <path d="M14 18v-7a6 6 0 0112 0v7" />
          <circle cx="20" cy="27" r="2" fill="#D4AF37" stroke="none" />
        </svg>
      </div>
      <p className="text-xs uppercase tracking-widest font-sans font-semibold text-hushh-muted">
        Encrypted Hub
      </p>
    </div>
  )
}

export default function WhatItDoes() {
  return (
    <section id="features" className="bg-hushh-bg py-20 md:py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Encrypted hub visual */}
        <div className="max-w-2xl mx-auto mb-16">
          <EncryptedHub />
        </div>

        {/* Section header */}
        <div className="mb-12">
          <p className="text-xs uppercase tracking-widest font-sans font-semibold text-gold mb-4">
            What It Does
          </p>
          <h2 className="font-serif" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)', lineHeight: 1.1 }}>
            <span className="font-bold text-hushh-text block">Your Agent. Your World.</span>
            <span className="italic font-medium block" style={{ color: '#3d3d3d' }}>Seamlessly Synced.</span>
          </h2>
          <p className="font-sans text-hushh-muted text-base leading-relaxed mt-4 max-w-2xl">
            Hushh Agents connect to your cloud, inbox, apps, and favourite brands to automate your digital life — with total transparency.
          </p>
        </div>

        {/* 2×2 feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {features.map((f) => (
            <div
              key={f.title}
              className="card-lift bg-white rounded-2xl p-8 border border-black/6 shadow-sm"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{ background: f.bg, border: '1px solid rgba(212,175,55,0.2)' }}
              >
                {f.icon}
              </div>
              <h3 className="font-serif text-2xl font-semibold text-hushh-text mb-3 leading-tight">
                {f.title}
              </h3>
              <p className="font-sans text-sm text-hushh-muted leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
