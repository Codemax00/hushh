// DNA Section — "Open Source DNA. Built Like Nature."
// Warm white bg, large serif heading, body copy, two CTA buttons, phone mockup with DNA helix

function DNAHelixSVG() {
  const totalNodes = 14
  const svgH = 320
  const svgW = 180
  const cx = svgW / 2

  const strand1 = []
  const strand2 = []
  const rungs = []

  for (let i = 0; i <= totalNodes; i++) {
    const y = (svgH / totalNodes) * i + 8
    const phase = (i / totalNodes) * Math.PI * 3.5
    const x1 = cx + Math.sin(phase) * 56
    const x2 = cx - Math.sin(phase) * 56
    strand1.push([x1, y])
    strand2.push([x2, y])
    if (Math.abs(Math.cos(phase)) > 0.8) {
      rungs.push({ x1, x2, y, lit: i < totalNodes * 0.65 })
    }
  }

  const makePath = (pts) =>
    pts.reduce((acc, [x, y], i) => {
      if (i === 0) return `M ${x.toFixed(1)} ${y.toFixed(1)}`
      const [px, py] = pts[i - 1]
      const mx = ((px + x) / 2).toFixed(1)
      const my = ((py + y) / 2).toFixed(1)
      return acc + ` Q ${px.toFixed(1)} ${py.toFixed(1)} ${mx} ${my}`
    }, '')

  return (
    <svg
      viewBox={`0 0 ${svgW} ${svgH}`}
      width={svgW}
      height={svgH}
      fill="none"
      style={{ filter: 'drop-shadow(0 0 20px rgba(0,229,255,0.4))' }}
    >
      <defs>
        <linearGradient id="dnaTeal" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#006064" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id="dnaGold" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#A88820" stopOpacity="0.3" />
        </linearGradient>
        <filter id="dnaGlowFilter">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Background strands (dim) */}
      <path d={makePath(strand1)} stroke="#003040" strokeWidth="2.5" strokeLinecap="round" />
      <path d={makePath(strand2)} stroke="#40300A" strokeWidth="2.5" strokeLinecap="round" />

      {/* Lit strands */}
      <path d={makePath(strand1)} stroke="url(#dnaTeal)" strokeWidth="2.5" strokeLinecap="round"
        filter="url(#dnaGlowFilter)" className="dna-strand" />
      <path d={makePath(strand2)} stroke="url(#dnaGold)" strokeWidth="2.5" strokeLinecap="round"
        filter="url(#dnaGlowFilter)" className="dna-strand" style={{ animationDelay: '0.4s' }} />

      {/* Unlit rungs */}
      {rungs.filter(r => !r.lit).map((r, i) => (
        <line key={`dim-${i}`} x1={r.x1.toFixed(1)} y1={r.y.toFixed(1)} x2={r.x2.toFixed(1)} y2={r.y.toFixed(1)}
          stroke="#1A3A3A" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      ))}

      {/* Lit rungs */}
      {rungs.filter(r => r.lit).map((r, i) => (
        <line key={`lit-${i}`} x1={r.x1.toFixed(1)} y1={r.y.toFixed(1)} x2={r.x2.toFixed(1)} y2={r.y.toFixed(1)}
          stroke="#00E5FF" strokeWidth="2" strokeLinecap="round" filter="url(#dnaGlowFilter)" />
      ))}

      {/* Node dots */}
      {strand1.filter((_, i) => i % 2 === 0).map(([x, y], i) => (
        <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r="3.5" fill="#00E5FF" opacity="0.7"
          filter="url(#dnaGlowFilter)" />
      ))}
    </svg>
  )
}

// Phone mockup containing DNA helix
function PhoneMockup() {
  return (
    <div className="relative mx-auto" style={{ width: 260 }}>
      {/* Phone frame */}
      <div
        className="relative rounded-[2.5rem] overflow-hidden shadow-2xl"
        style={{
          background: 'linear-gradient(160deg, #0d1a1f 0%, #060d0f 100%)',
          border: '2px solid rgba(255,255,255,0.08)',
          padding: '20px 16px',
        }}
      >
        {/* Notch */}
        <div className="w-20 h-5 mx-auto bg-black rounded-full mb-4" />

        {/* DNA content */}
        <div className="flex flex-col items-center gap-3">
          <DNAHelixSVG />
          <div className="text-center">
            <p className="text-xs font-sans font-semibold text-white/60 uppercase tracking-widest">
              DNA Protocol Active
            </p>
            <p className="text-xs font-sans text-white/35 mt-1">
              Consent modules: 12 operons
            </p>
          </div>
        </div>

        {/* Home bar */}
        <div className="w-24 h-1 mx-auto bg-white/20 rounded-full mt-5" />
      </div>

      {/* Glow emanation */}
      <div
        className="absolute inset-0 rounded-[2.5rem] pointer-events-none"
        style={{
          boxShadow: '0 0 80px 20px rgba(0,229,255,0.12)',
          zIndex: -1,
        }}
      />
    </div>
  )
}

export default function DNASection() {
  return (
    <section id="dna" className="bg-hushh-bg py-20 md:py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <div>
            <p className="text-xs uppercase tracking-widest font-sans font-semibold text-gold mb-5">
              Explore the Stack
            </p>
            <h2 className="font-serif mb-6" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)', lineHeight: 1.1 }}>
              <span className="font-bold text-hushh-text block">Open Source DNA.</span>
              <span className="italic font-medium block" style={{ color: '#3d3d3d' }}>Built Like Nature.</span>
            </h2>
            <p className="font-sans text-hushh-muted text-base leading-relaxed mb-8 max-w-lg">
              Inspired by how bacteria share DNA, Hushh Protocol lets developers copy, paste, and remix consent modules ("operons") that run anywhere — Safari, iOS, GCP.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <a
                href="https://hushh.ai/consent-ai-protocol"
                target="_blank"
                rel="noopener noreferrer"
                className="relative overflow-hidden btn-shimmer inline-flex items-center gap-2 px-6 py-3.5 rounded-lg font-sans font-semibold text-sm text-white tracking-wide"
                style={{ background: 'linear-gradient(135deg,#D4AF37,#A88820)' }}
                id="dna-protocol-btn"
              >
                VIEW THE CONSENT PROTOCOL
              </a>
              <a
                href="https://github.com/hushh-labs"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg font-sans font-semibold text-sm text-hushh-text tracking-wide border-2 border-hushh-text hover:bg-hushh-text hover:text-white transition-colors duration-300"
                id="dna-github-btn"
              >
                <svg viewBox="0 0 24 24" width="18" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                CONTRIBUTE ON GITHUB
              </a>
            </div>

            {/* Operon tags */}
            <div className="flex flex-wrap gap-2 mt-8">
              {['consent.read', 'data.sync', 'vault.encrypt', 'agent.authorize', 'flow.trigger'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-mono border"
                  style={{
                    background: 'rgba(0,229,255,0.06)',
                    border: '1px solid rgba(0,229,255,0.2)',
                    color: '#00BCD4',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right — phone + DNA helix */}
          <div className="flex justify-center">
            <div className="float" style={{ animationDelay: '0.5s' }}>
              <PhoneMockup />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
