// "Why Hushh?" section — Built for Trust. Designed for Control.
// White warm background, gold checkmarks, trust feature list

const trustFeatures = [
  {
    title: 'iOS Verified',
    desc: 'Exclusive to authenticated Apple iOS users for maximum network integrity.',
    icon: (
      <svg viewBox="0 0 24 24" width="22" fill="none" stroke="#D4AF37" strokeWidth="1.6" strokeLinecap="round">
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2" />
        <path d="M15 9l-4.5 4.5L8 12" />
      </svg>
    ),
  },
  {
    title: 'Consent-Native',
    desc: 'Built on a foundational layer where user permission is the primary directive.',
    icon: (
      <svg viewBox="0 0 24 24" width="22" fill="none" stroke="#D4AF37" strokeWidth="1.6" strokeLinecap="round">
        <path d="M12 2l7 3v6c0 5-3.5 9-7 10C8.5 20 5 16 5 11V5l7-3z" />
      </svg>
    ),
  },
  {
    title: 'Open Source & Secure',
    desc: 'Transparent codebase audited for security and privacy by the community.',
    icon: (
      <svg viewBox="0 0 24 24" width="22" fill="none" stroke="#D4AF37" strokeWidth="1.6" strokeLinecap="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
  },
  {
    title: 'Expert Engineering',
    desc: 'Developed by ex-Google AI infrastructure leaders with a mission for data sovereignty.',
    icon: (
      <svg viewBox="0 0 24 24" width="22" fill="none" stroke="#D4AF37" strokeWidth="1.6" strokeLinecap="round">
        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
      </svg>
    ),
  },
]

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" fill="none" className="flex-shrink-0 mt-0.5">
      <path d="M4 10l4 4 8-8" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function WhyHushh() {
  return (
    <section id="why" className="bg-hushh-bg py-20 md:py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left — heading + list */}
          <div>
            <p className="text-xs uppercase tracking-widest font-sans font-semibold text-gold mb-5">
              Why Hushh?
            </p>
            <h2 className="font-serif mb-5" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.1 }}>
              <span className="font-bold text-hushh-text block">Built for Trust.</span>
              <span className="italic font-medium text-hushh-text block">Designed for Control.</span>
            </h2>
            <p className="font-sans text-hushh-muted text-base leading-relaxed mb-10 max-w-lg">
              Every digital interaction begins with absolute consent. We've built a personal AI agent that operates exclusively on your terms, putting data sovereignty back in your hands—not the algorithms'.
            </p>

            {/* Feature list with gold checks */}
            <ul className="flex flex-col gap-6">
              {trustFeatures.map((f) => (
                <li key={f.title} className="flex items-start gap-4">
                  <CheckIcon />
                  <div>
                    <p className="font-sans font-semibold text-hushh-text mb-0.5">{f.title}</p>
                    <p className="font-sans text-sm text-hushh-muted leading-relaxed">{f.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — feature icon cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {trustFeatures.map((f, i) => (
              <div
                key={f.title}
                className="card-lift rounded-2xl p-6 border border-black/6 bg-white"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.2)' }}
                >
                  {f.icon}
                </div>
                <h3 className="font-serif text-lg font-semibold text-hushh-text mb-2">{f.title}</h3>
                <p className="font-sans text-sm text-hushh-muted leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
