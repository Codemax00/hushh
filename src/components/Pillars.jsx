// "Five Pillars of Power" section
// Dark background cards with background imagery effect, gold icons, "EXPLORE NOW →" CTAs
// Exact match to screenshots: 2-col grid, full dark cards with imagery backgrounds

const pillars = [
  {
    id: 'agent',
    title: 'Hushh Agent',
    desc: 'Your intelligent companion. Acts with context and absolute user consent.',
    href: 'https://hushh.ai/agents',
    icon: (
      <svg viewBox="0 0 24 24" width="24" fill="none" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
        <circle cx="12" cy="8" r="2" fill="rgba(212,175,55,0.3)" stroke="none" />
      </svg>
    ),
    // Dark teal-green card — matches "hushh agent" screenshot (laptop image)
    bg: 'linear-gradient(160deg, #0d2018 0%, #091510 60%, #04100c 100%)',
    accentColor: '#D4AF37',
    wide: false,
  },
  {
    id: 'vault',
    title: 'Hushh Vault',
    desc: 'Secure, encrypted storage for your most sensitive personal data assets.',
    href: 'https://hushh.ai/hushh-vault',
    icon: (
      <svg viewBox="0 0 24 24" width="24" fill="none" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0110 0v4" />
      </svg>
    ),
    bg: 'linear-gradient(160deg, #101820 0%, #0a1220 60%, #05090f 100%)',
    accentColor: '#D4AF37',
    wide: false,
  },
  {
    id: 'link',
    title: 'Hushh Link',
    desc: 'The identity and permissions layer that connects you seamlessly to the web.',
    href: 'https://hushh.ai/hushh-link',
    icon: (
      <svg viewBox="0 0 24 24" width="24" fill="none" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
      </svg>
    ),
    // Matches screenshot — teal chain-link imagery
    bg: 'linear-gradient(160deg, #04191a 0%, #031417 60%, #020e10 100%)',
    accentColor: '#D4AF37',
    wide: false,
  },
  {
    id: 'flow',
    title: 'Hushh Flow',
    desc: 'Automation tools for brands to discover and interact with users fairly.',
    href: 'https://hushh.ai/products/hushh-flow',
    icon: (
      <svg viewBox="0 0 24 24" width="24" fill="none" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    ),
    // Matches screenshot — dark with wave/flow visual
    bg: 'linear-gradient(160deg, #0f1518 0%, #080f12 60%, #040a0c 100%)',
    accentColor: '#D4AF37',
    wide: false,
  },
  {
    id: 'grid',
    title: 'Hushh Grid',
    desc: 'The compute engine built for agentic AI.',
    href: 'https://hushh.ai/products/hushh-grid',
    icon: (
      <svg viewBox="0 0 24 24" width="24" fill="none" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
    // Matches screenshot — dark with circuit board imagery
    bg: 'linear-gradient(160deg, #0b1810 0%, #071210 60%, #040c08 100%)',
    accentColor: '#D4AF37',
    wide: true, // spans full width (only 5 items, last one full width)
  },
]

// Decorative background pattern SVGs for each card
const cardPatterns = {
  agent: (
    <svg className="absolute inset-0 w-full h-full opacity-15" viewBox="0 0 400 300" fill="none" preserveAspectRatio="xMidYMid slice">
      <circle cx="300" cy="200" r="120" stroke="#00FF88" strokeWidth="0.5" />
      <circle cx="300" cy="200" r="80" stroke="#00FF88" strokeWidth="0.5" />
      <circle cx="320" cy="180" r="40" fill="rgba(0,255,136,0.08)" />
      <text x="260" y="240" fill="rgba(0,255,136,0.15)" fontSize="11" fontFamily="monospace">How can I help you?</text>
    </svg>
  ),
  vault: (
    <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 400 300" fill="none" preserveAspectRatio="xMidYMid slice">
      <rect x="120" y="80" width="160" height="140" rx="12" stroke="#4FC3F7" strokeWidth="0.5" />
      <rect x="140" y="100" width="120" height="100" rx="8" stroke="#4FC3F7" strokeWidth="0.5" />
      <line x1="200" y1="80" x2="200" y2="220" stroke="#4FC3F7" strokeWidth="0.3" />
    </svg>
  ),
  link: (
    <svg className="absolute inset-0 w-full h-full opacity-15" viewBox="0 0 400 300" fill="none" preserveAspectRatio="xMidYMid slice">
      <path d="M80 150 Q160 80 240 150 Q320 220 400 150" stroke="#00E5FF" strokeWidth="1.5" />
      <circle cx="180" cy="120" r="20" stroke="#00E5FF" strokeWidth="0.8" />
      <circle cx="280" cy="180" r="16" stroke="#00E5FF" strokeWidth="0.8" />
      <line x1="180" y1="140" x2="264" y2="180" stroke="#00E5FF" strokeWidth="0.8" strokeDasharray="4 4" />
    </svg>
  ),
  flow: (
    <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 400 300" fill="none" preserveAspectRatio="xMidYMid slice">
      <path d="M0 200 Q100 100 200 150 Q300 200 400 100" stroke="#00BCD4" strokeWidth="1.5" />
      <path d="M0 240 Q100 140 200 190 Q300 240 400 140" stroke="#00BCD4" strokeWidth="1" />
      <path d="M0 160 Q100 60 200 110 Q300 160 400 60" stroke="#00BCD4" strokeWidth="0.5" />
    </svg>
  ),
  grid: (
    <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 400 300" fill="none" preserveAspectRatio="xMidYMid slice">
      {Array.from({ length: 8 }, (_, i) =>
        Array.from({ length: 6 }, (_, j) => (
          <rect key={`${i}-${j}`} x={i * 50 + 10} y={j * 50 + 10} width="30" height="30" rx="4" stroke="#00FF88" strokeWidth="0.4" />
        ))
      )}
    </svg>
  ),
}

function PillarCard({ pillar, fullWidth }) {
  return (
    <div
      className={`pillar-card relative overflow-hidden rounded-2xl p-8 flex flex-col justify-between min-h-[280px] ${fullWidth ? 'col-span-full' : ''}`}
      style={{ background: pillar.bg }}
    >
      {/* Decorative background pattern */}
      {cardPatterns[pillar.id]}

      {/* Content */}
      <div className="relative z-10">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
          style={{ background: 'rgba(212,175,55,0.12)', border: '1px solid rgba(212,175,55,0.25)' }}
        >
          {pillar.icon}
        </div>
        <h3 className="font-serif text-2xl md:text-3xl font-semibold text-white mb-3 leading-tight">
          {pillar.title}
        </h3>
        <p className="font-sans text-sm text-white/55 leading-relaxed max-w-xs">{pillar.desc}</p>
      </div>

      {/* EXPLORE NOW link */}
      <a
        href={pillar.href}
        target="_blank"
        rel="noopener noreferrer"
        className="relative z-10 inline-flex items-center gap-2 mt-6 text-xs font-sans font-semibold tracking-widest uppercase transition-colors duration-200"
        style={{ color: '#D4AF37' }}
        id={`pillar-${pillar.id}-link`}
      >
        Explore Now
        <svg viewBox="0 0 16 16" width="14" fill="none">
          <path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </div>
  )
}

export default function Pillars() {
  return (
    <section id="products" className="bg-hushh-bg py-20 md:py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <p className="text-xs uppercase tracking-widest font-sans font-semibold text-gold mb-4">
            One Agent. Five Pillars of Power.
          </p>
          <h2 className="font-serif" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)', lineHeight: 1.1 }}>
            <span className="font-bold text-hushh-text block">One Agent.</span>
            <span className="italic font-medium block" style={{ color: '#3d3d3d' }}>Five Pillars of Power.</span>
          </h2>
          <p className="font-sans text-hushh-muted text-base leading-relaxed mt-4 max-w-xl">
            Ready to take control of your digital future?
          </p>
        </div>

        {/* 2-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {pillars.map((p) => (
            <PillarCard key={p.id} pillar={p} fullWidth={p.wide} />
          ))}
        </div>
      </div>
    </section>
  )
}
