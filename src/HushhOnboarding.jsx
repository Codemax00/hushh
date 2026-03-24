import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Slide1 from './slides/Slide1'
import Slide2 from './slides/Slide2'
import Slide3 from './slides/Slide3'
import Slide4 from './slides/Slide4'

const SLIDE_COUNT = 4

const slideVariants = {
  enter: (dir) => ({
    x: dir > 0 ? 80 : -80,
    opacity: 0,
    filter: 'blur(4px)',
  }),
  center: {
    x: 0,
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  exit: (dir) => ({
    x: dir > 0 ? -80 : 80,
    opacity: 0,
    filter: 'blur(4px)',
    transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

// Step indicator dots
function Stepper({ current, total }) {
  return (
    <div className="flex items-center gap-3">
      {Array.from({ length: total }, (_, i) => (
        <div key={i} className="flex items-center gap-3">
          <motion.div
            animate={{
              scale: i === current ? 1 : 0.8,
              opacity: i < current ? 0.5 : i === current ? 1 : 0.3,
            }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="relative flex items-center justify-center"
          >
            <div
              className="rounded-full transition-all duration-300"
              style={{
                width: i === current ? 28 : 8,
                height: 8,
                background:
                  i < current
                    ? 'linear-gradient(90deg,#A88820,#D4AF37)'
                    : i === current
                    ? 'linear-gradient(90deg,#F0D060,#D4AF37)'
                    : '#2A2A2A',
                boxShadow:
                  i === current ? '0 0 12px 2px rgba(212,175,55,0.5)' : 'none',
                transition: 'width 300ms ease-in-out, background 300ms ease-in-out',
              }}
            />
          </motion.div>
          {i < total - 1 && (
            <div
              className="h-px rounded"
              style={{
                width: 20,
                background:
                  i < current
                    ? 'linear-gradient(90deg,#D4AF37,#A88820)'
                    : '#2A2A2A',
                transition: 'background 300ms ease-in-out',
              }}
            />
          )}
        </div>
      ))}
    </div>
  )
}

export default function HushhOnboarding() {
  const [slide, setSlide] = useState(0)
  const [dir, setDir] = useState(1)

  const goNext = () => {
    setDir(1)
    setSlide((s) => Math.min(s + 1, SLIDE_COUNT - 1))
  }

  const restart = () => {
    setDir(-1)
    setSlide(0)
  }

  const slides = [
    <Slide1 onNext={goNext} />,
    <Slide2 onNext={goNext} />,
    <Slide3 onNext={goNext} />,
    <Slide4 onRestart={restart} />,
  ]

  const slideLabels = ['Welcome', 'Data Sourcing', 'DNA Minting', 'The Vault']

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4"
      style={{ background: '#080808' }}>
      {/* Card container */}
      <div
        className="relative overflow-hidden rounded-3xl flex flex-col"
        style={{
          width: '100%',
          maxWidth: 480,
          height: 720,
          maxHeight: '95vh',
          background: 'linear-gradient(160deg, #141414 0%, #0D0D0D 40%, #0A0A0A 100%)',
          boxShadow: '0 0 0 1px rgba(212,175,55,0.1), 0 32px 80px rgba(0,0,0,0.8), 0 0 60px rgba(212,175,55,0.05)',
        }}
      >
        {/* Top chrome bar */}
        <div
          className="flex items-center justify-between px-6 py-4 flex-shrink-0"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
        >
          {/* Logo word mark */}
          <div className="flex items-center gap-2">
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg,#F0D060,#D4AF37,#A88820)',
                boxShadow: '0 0 10px rgba(212,175,55,0.5)',
              }}
            >
              <svg viewBox="0 0 12 12" width="10" fill="none">
                <rect x="2" y="2" width="2" height="8" rx="1" fill="#080808" />
                <rect x="8" y="2" width="2" height="8" rx="1" fill="#080808" />
                <rect x="2" y="5" width="8" height="2" rx="1" fill="#080808" />
              </svg>
            </div>
            <span className="font-serif text-sm font-bold text-white/70 tracking-wide">hushh</span>
          </div>

          {/* Step counter */}
          <span className="text-xs text-white/25 font-sans">
            {slideLabels[slide]}
          </span>

          {/* Stepper pills */}
          <Stepper current={slide} total={SLIDE_COUNT} />
        </div>

        {/* Slide content */}
        <div className="relative flex-1 overflow-hidden">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={slide}
              custom={dir}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0"
            >
              {slides[slide]}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom watermark */}
        <div
          className="flex items-center justify-center py-3 flex-shrink-0"
          style={{ borderTop: '1px solid rgba(255,255,255,0.03)' }}
        >
          <p className="text-xs text-white/20 font-sans tracking-widest uppercase">
            Consent is the New Cookie · hushh protocol
          </p>
        </div>
      </div>
    </div>
  )
}
