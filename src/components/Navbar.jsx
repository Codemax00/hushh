import { useState } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-hushh-bg/95 backdrop-blur-sm border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="font-serif text-2xl font-medium text-hushh-text tracking-tight">
          hu<span className="font-bold">shh</span>
        </a>

        {/* Desktop nav — hidden on mobile */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-sans text-hushh-muted">
          <a href="#why" className="hover:text-hushh-text transition-colors duration-200">Why Hushh</a>
          <a href="#products" className="hover:text-hushh-text transition-colors duration-200">Products</a>
          <a href="#dna" className="hover:text-hushh-text transition-colors duration-200">DNA Protocol</a>
          <a href="#agentic" className="hover:text-hushh-text transition-colors duration-200">How it Works</a>
          <a href="#consent" className="hover:text-hushh-text transition-colors duration-200">For Brands</a>
        </nav>

        {/* Right icons */}
        <div className="flex items-center gap-4">
          <button aria-label="Search" className="text-hushh-muted hover:text-hushh-text transition-colors">
            <svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" /><path d="M17 17l4 4" />
            </svg>
          </button>
          <button
            aria-label="Menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-hushh-muted hover:text-hushh-text transition-colors"
          >
            <svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-hushh-bg border-t border-black/5 px-6 py-4 flex flex-col gap-4 text-sm font-sans text-hushh-muted">
          {['Why Hushh', 'Products', 'DNA Protocol', 'How it Works', 'For Brands'].map((item) => (
            <a key={item} href="#" onClick={() => setMenuOpen(false)} className="hover:text-hushh-text transition-colors">
              {item}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
