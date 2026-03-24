import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import Ticker from './components/Ticker'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhyHushh from './components/WhyHushh'
import WhatItDoes from './components/WhatItDoes'
import Pillars from './components/Pillars'
import DNASection from './components/DNASection'
import AgenticSection from './components/AgenticSection'
import ConsentSection from './components/ConsentSection'
import Footer from './components/Footer'
import BottomNav from './components/BottomNav'
import Onboarding from './components/Onboarding'
import DataTimeline from './components/DataTimeline'

const ONBOARDING_KEY = 'hushh_onboarded'

export default function App() {
  // Show onboarding if not yet completed (persisted in sessionStorage)
  const [showOnboarding, setShowOnboarding] = useState(
    () => !sessionStorage.getItem(ONBOARDING_KEY)
  )

  const handleOnboardingComplete = () => {
    sessionStorage.setItem(ONBOARDING_KEY, '1')
    setShowOnboarding(false)
  }

  // Scroll-triggered fade-in animations
  useEffect(() => {
    const targets = document.querySelectorAll('.fade-in-up')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible')
        })
      },
      { threshold: 0.12 }
    )
    targets.forEach((t) => observer.observe(t))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen">
      {/* ── Smart Onboarding overlay ── */}
      <AnimatePresence>
        {showOnboarding && (
          <Onboarding onComplete={handleOnboardingComplete} />
        )}
      </AnimatePresence>

      {/* ── Main site ── */}
      <Ticker />
      <Navbar />
      <main>
        <Hero />
        <WhyHushh />
        <WhatItDoes />
        <Pillars />
        <DNASection />
        <DataTimeline />
        <AgenticSection />
        <ConsentSection />
      </main>
      <Footer />
      <BottomNav />
    </div>
  )
}
