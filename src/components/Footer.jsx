// Footer — dark bg, hushh logo, nav links, social icons, legal

const footerLinks = {
  Products: [
    { label: 'Hushh Agent', href: 'https://hushh.ai/agents' },
    { label: 'Hushh Vault', href: 'https://hushh.ai/hushh-vault' },
    { label: 'Hushh Link', href: 'https://hushh.ai/hushh-link' },
    { label: 'Hushh Flow', href: 'https://hushh.ai/products/hushh-flow' },
    { label: 'Hushh Grid', href: 'https://hushh.ai/products/hushh-grid' },
  ],
  Company: [
    { label: 'About Us', href: '#' },
    { label: 'Contact', href: 'https://hushh.ai/contact-us' },
    { label: 'Book a Demo', href: 'https://hushh.ai/demoBookingPage' },
    { label: 'GitHub', href: 'https://github.com/hushh-labs' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Consent Protocol', href: 'https://hushh.ai/consent-ai-protocol' },
  ],
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer style={{ background: '#0a0e14' }} className="px-6 pt-16 pb-32 md:pb-20">
      <div className="max-w-7xl mx-auto">
        {/* Top row */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-16">
          {/* Brand */}
          <div className="col-span-2">
            <p className="font-serif text-2xl font-medium text-white mb-3 tracking-tight">
              hu<span className="font-bold">shh</span>
            </p>
            <p className="font-sans text-sm text-white/40 leading-relaxed max-w-xs">
              The world's first personal data agent platform. Your data, your rules. Always.
            </p>
            {/* Pill badge */}
            <div
              className="inline-flex items-center gap-2 mt-5 px-3 py-1.5 rounded-full"
              style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.2)' }}
            >
              <span className="w-1.5 h-1.5 rounded-full pulse-dot" style={{ background: '#D4AF37' }} />
              <span className="text-xs font-sans font-semibold text-gold">iOS Verified Platform</span>
            </div>

            {/* Social */}
            <div className="flex gap-4 mt-6">
              <a href="https://github.com/hushh-labs" target="_blank" rel="noopener noreferrer"
                className="text-white/35 hover:text-gold transition-colors duration-200">
                <GithubIcon />
              </a>
              <a href="#" className="text-white/35 hover:text-gold transition-colors duration-200">
                <svg viewBox="0 0 24 24" width="18" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="#" className="text-white/35 hover:text-gold transition-colors duration-200">
                <svg viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <p className="text-xs uppercase tracking-widest font-sans font-semibold text-white/40 mb-5">
                {heading}
              </p>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="text-sm font-sans text-white/50 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/6 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-sans text-white/25">
            © 2025 hushh.ai · All rights reserved
          </p>
          <p className="text-xs font-sans text-white/20">
            Consent is the New Cookie · Built with trust, privacy, and power.
          </p>
        </div>
      </div>
    </footer>
  )
}
