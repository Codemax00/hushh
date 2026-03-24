// Agentic Intelligence section — step-by-step flow
// "Real outcomes. One tap. Zero effort."

const steps = [
  {
    num: '1',
    title: 'Send Request',
    desc: 'You send one smart request.',
    icon: (
      <svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <line x1="22" y1="2" x2="11" y2="13" />
        <polygon points="22 2 15 22 11 13 2 9 22 2" />
      </svg>
    ),
  },
  {
    num: '2',
    title: 'Agent Analysis (PDA/Kai)',
    desc: 'Your agent identifies behaviors others track—like "Your habits suggest you spend more at night".',
    icon: (
      <svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.35-4.35" />
        <path d="M8 11h6M11 8v6" />
      </svg>
    ),
  },
  {
    num: '3',
    title: 'Direct Response',
    desc: 'Trusted brand agents respond to your agent — not your inbox.',
    icon: (
      <svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </svg>
    ),
  },
  {
    num: '4',
    title: 'Final Choice',
    desc: 'You choose, securely and effortlessly.',
    icon: (
      <svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
  },
]

// Connector arrow between steps
function StepArrow() {
  return (
    <div className="hidden md:flex items-center justify-center px-2">
      <svg viewBox="0 0 32 16" width="32" fill="none">
        <path d="M0 8h28M22 2l8 6-8 6" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

export default function AgenticSection() {
  return (
    <section id="agentic" className="bg-white py-20 md:py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="text-xs uppercase tracking-widest font-sans font-semibold text-gold mb-4">
            Agentic Intelligence in Action
          </p>
          <h2 className="font-serif mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', lineHeight: 1.1 }}>
            <span className="font-bold text-hushh-text block">Real outcomes.</span>
            <span className="italic font-medium block" style={{ color: '#3d3d3d' }}>One tap. Zero effort.</span>
          </h2>
          <p className="font-sans text-hushh-muted text-base leading-relaxed max-w-xl mx-auto">
            A seamless, four-step pipeline that places you in complete control of every digital interaction.
          </p>
        </div>

        {/* Step flow — horizontal on desktop, vertical on mobile */}
        <div className="flex flex-col md:flex-row items-start md:items-stretch gap-6 md:gap-0">
          {steps.flatMap((step, i) => {
            const card = (
              <div
                key={step.num}
                className="flex-1 card-lift rounded-2xl border border-black/6 bg-hushh-bg p-7 flex flex-col gap-4"
              >
                <div className="flex items-center gap-3">
                  <div className="step-number">{step.num}</div>
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: 'rgba(212,175,55,0.08)', border: '1px solid rgba(212,175,55,0.2)', color: '#D4AF37' }}
                  >
                    {step.icon}
                  </div>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-hushh-text mb-2">{step.title}</h3>
                  <p className="font-sans text-sm text-hushh-muted leading-relaxed">{step.desc}</p>
                </div>
              </div>
            )
            return i < steps.length - 1
              ? [card, <StepArrow key={`arrow-${i}`} />]
              : [card]
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <a
            href="https://hushh.ai/products/personal-data-agent"
            target="_blank"
            rel="noopener noreferrer"
            className="relative overflow-hidden btn-shimmer inline-flex items-center gap-2 px-8 py-4 rounded-lg font-sans font-semibold text-sm text-white tracking-wide"
            style={{ background: 'linear-gradient(135deg,#D4AF37,#A88820)' }}
            id="agentic-cta-btn"
          >
            Start With Your Agent →
          </a>
        </div>
      </div>
    </section>
  )
}
