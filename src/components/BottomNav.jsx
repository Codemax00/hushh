// Fixed floating bottom nav — exact replica of hushh.ai
// Dark rounded pill, 4 icon tabs + central gold H button

import { useState } from 'react'

const navItems = [
  {
    id: 'home',
    label: 'HOME',
    icon: (
      <svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    href: '#hero',
  },
  {
    id: 'agents',
    label: 'AGENTS',
    icon: (
      <svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6" />
        <circle cx="20" cy="8" r="2" />
        <path d="M21 5.3l.6-.6" />
      </svg>
    ),
    href: '#products',
  },
  // spacer for the center button
  null,
  {
    id: 'comm',
    label: 'COMM',
    icon: (
      <svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </svg>
    ),
    href: '#consent',
  },
  {
    id: 'profile',
    label: 'PROFILE',
    icon: (
      <svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
    href: '#',
  },
]

export default function BottomNav() {
  const [active, setActive] = useState('home')

  return (
    <nav className="bottom-nav">
      {navItems.map((item, i) => {
        if (item === null) {
          // Center H button
          return (
            <a
              key="center"
              href="#hero"
              onClick={() => setActive('home')}
              className="relative flex items-center justify-center"
              style={{ width: 52, height: 52, borderRadius: '50%', marginTop: -10 }}
              id="bottom-nav-h-btn"
            >
              {/* Outer gold ring */}
              <div
                className="absolute inset-0 rounded-full pulse-dot"
                style={{ border: '2.5px solid #D4AF37' }}
              />
              {/* Inner fill */}
              <div
                className="relative w-12 h-12 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #14202E 0%, #1a2a3a 100%)' }}
              >
                <span className="font-serif text-lg font-bold" style={{ color: '#D4AF37' }}>H</span>
              </div>
            </a>
          )
        }

        return (
          <a
            key={item.id}
            href={item.href}
            onClick={() => setActive(item.id)}
            className="flex flex-col items-center gap-1 transition-colors duration-200"
            style={{ color: active === item.id ? '#fff' : 'rgba(255,255,255,0.4)' }}
            id={`bottom-nav-${item.id}-btn`}
          >
            {item.icon}
            <span className="text-[9px] font-sans font-semibold tracking-wider">{item.label}</span>
          </a>
        )
      })}
    </nav>
  )
}
