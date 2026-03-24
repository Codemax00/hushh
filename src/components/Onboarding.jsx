import { useState, useEffect, useCallback, useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useGoogleLogin } from '@react-oauth/google'
import { useDropoffTracker } from '../hooks/useDropoffTracker'

/* ─── Shared Variants ──────────────────────── */
const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? 100 : -100, opacity: 0, filter: 'blur(8px)' }),
  center: { x: 0, opacity: 1, filter: 'blur(0px)', transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit: (dir) => ({ x: dir > 0 ? -100 : 100, opacity: 0, filter: 'blur(8px)', transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] } }),
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { delay, duration: 0.6, ease: 'easeOut' } },
})

/* ─── 0. Entry Slide: The Setup ────────────────── */
function SlideEntry({ onNext }) {
  const { trackEnter, trackComplete } = useDropoffTracker(0)
  useEffect(() => { trackEnter() }, [])

  return (
    <div className="flex flex-col items-center justify-center h-full px-8 text-center bg-black">
      <motion.div {...fadeUp(0.2)} className="mb-8">
        <h1 className="font-serif font-bold text-4xl mb-4 text-white">
          This is what your digital life looks like.
        </h1>
        <p className="font-sans text-white/50 text-base max-w-xs mx-auto mb-10">
          Most of it is visible to everyone but you. Let's reveal the patterns.
        </p>
      </motion.div>

      <motion.button
        onClick={() => { trackComplete(); onNext() }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="px-10 py-4 rounded-full font-sans font-bold text-black bg-white"
      >
        Reveal My Exposure →
      </motion.button>
    </div>
  )
}

/* ─── 1-3. Reveal Slide: Sequential Exposure ────────── */
function SlideRevealCards({ onNext }) {
  const [step, setStep] = useState(0)
  const { trackEnter, trackComplete } = useDropoffTracker(1)
  useEffect(() => { trackEnter() }, [])

  const cards = [
    {
      title: "We can predict your clothing size across brands",
      desc: "Based on 32 purchase receipts and browser history from the last 6 months.",
      icon: "👕"
    },
    {
      title: "You visited Blue Tokai 17 times last month",
      desc: "Mostly after 6 PM, usually on Tuesdays. Patterns suggest a recurring meeting or routine.",
      icon: "☕"
    },
    {
      title: "You searched for 'Sleep Apnea' at 2:14 AM",
      desc: "Combined with your health metrics, a profile is being built around your wellness concerns.",
      icon: "🌙"
    }
  ]

  const nextStep = () => {
    if (step < cards.length - 1) {
      setStep(step + 1)
    } else {
      trackComplete(); onNext()
    }
  }

  return (
    <div className="flex flex-col items-center justify-center h-full px-8 bg-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 1.1, y: -20 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-sm p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
        >
          <div className="text-4xl mb-6">{cards[step].icon}</div>
          <h2 className="font-serif text-2xl font-bold text-white mb-4 leading-tight">
            "{cards[step].title}"
          </h2>
          <p className="font-sans text-white/60 text-sm leading-relaxed mb-8">
            {cards[step].desc}
          </p>
          <button
            onClick={nextStep}
            className="w-full py-4 rounded-2xl font-sans font-bold text-sm bg-white text-black"
          >
            {step < cards.length - 1 ? "Next Reveal" : "Continue"}
          </button>
        </motion.div>
      </AnimatePresence>
      <div className="mt-8 flex gap-2">
        {cards.map((_, i) => (
          <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === step ? 'w-8 bg-white' : 'w-2 bg-white/20'}`} />
        ))}
      </div>
    </div>
  )
}

/* ─── 4. Realization Slide: Cognitive Dissonance ─────── */
function SlideDissonance({ onNext }) {
  const { trackEnter, trackComplete } = useDropoffTracker(2)
  useEffect(() => { trackEnter() }, [])

  return (
    <div className="flex flex-col items-center justify-center h-full px-8 text-center bg-black">
      <motion.h2 {...fadeUp(0)} className="font-serif text-3xl font-bold text-white mb-10 leading-tight">
        Did you expect this data to be so visible?
      </motion.h2>

      <div className="flex flex-col gap-4 w-full max-w-xs">
        <button
          onClick={() => { trackComplete({ choice: 'yes' }); onNext() }}
          className="py-4 rounded-2xl font-sans font-bold text-white border border-white/20 hover:bg-white/10 transition-colors"
        >
          Yes, I was aware
        </button>
        <button
          onClick={() => { trackComplete({ choice: 'no' }); onNext() }}
          className="py-4 rounded-2xl font-sans font-bold text-black bg-white"
        >
          No, it's unsettling
        </button>
      </div>
    </div>
  )
}

/* ─── 5. Dashboard Slide: The Solution ─────────────── */
function SlideDashboard({ onNext }) {
  const { trackEnter, trackComplete } = useDropoffTracker(3)
  useEffect(() => { trackEnter() }, [])

  return (
    <div className="flex flex-col h-full bg-[#faf9f6]">
      <div className="p-6 border-b border-black/5 bg-white">
        <h2 className="font-serif text-2xl font-bold text-black">Your Private Economy</h2>
        <p className="text-xs text-black/40 font-sans uppercase tracking-widest mt-1">Unified Data View · Active</p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5">
        {/* Unified Data View - CONNECTION */}
        <div className="bg-white p-5 rounded-2xl border border-black/5 shadow-sm">
          <p className="text-[10px] uppercase font-bold text-gold mb-3">Unified Insight</p>
          <h3 className="font-serif text-lg font-bold mb-2">Cross-Pattern Found</h3>
          <p className="text-xs text-black/60 leading-relaxed mb-4">
            Combining <strong>Amazon (Purchase)</strong> + <strong>Apple Health (Sleep)</strong> + <strong>Google Maps (Late Night Coffee)</strong>.
          </p>
          <div className="p-3 bg-red-50 rounded-xl border border-red-100 flex items-center gap-3">
            <span className="text-xl">⚠️</span>
            <p className="text-[11px] font-sans font-semibold text-red-900 leading-snug">
              Unprotected correlation being shared with 4 ad networks.
            </p>
          </div>
        </div>

        {/* Prediction Cards */}
        <div className="bg-white p-5 rounded-2xl border border-black/5 shadow-sm">
          <p className="text-[10px] uppercase font-bold text-gold mb-3">Prediction Cards</p>
          <div className="space-y-3">
             <div className="flex items-center gap-3 p-3 rounded-xl bg-gold/5 border border-gold/10">
                <span className="text-2xl">🛍️</span>
                <div>
                  <p className="text-xs font-bold">Shopping Prediction</p>
                  <p className="text-[10px] text-black/50">"Size M (Nike) next month"</p>
                </div>
             </div>
             <div className="flex items-center gap-3 p-3 rounded-xl bg-gold/5 border border-gold/10 opacity-60">
                <span className="text-2xl">🚗</span>
                <div>
                  <p className="text-xs font-bold">Travel Prediction</p>
                  <p className="text-[10px] text-black/50">"Airport visit Friday at 4 PM"</p>
                </div>
             </div>
          </div>
        </div>

        {/* Agent Insights - CONFRONTATIONAL */}
        <div className="bg-[#14202E] p-6 rounded-2xl text-white">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <p className="text-[10px] font-bold uppercase tracking-wider text-white/50">Agent PDA/Kai</p>
          </div>
          <p className="font-serif text-lg leading-snug mb-4">
            "Your habits suggest you are spending 14% more during late-night hours when impulse control is lower."
          </p>
          <div className="h-px bg-white/10 mb-4" />
          <p className="text-[10px] text-white/40 italic">Insight based on real-time transaction monitoring.</p>
        </div>

        {/* Activity Tracking - BEHAVIORAL PROFILING */}
        <div className="bg-white p-5 rounded-2xl border border-black/5 shadow-sm mb-6">
          <p className="text-[10px] uppercase font-bold text-gold mb-3">Behavioral Profile</p>
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold">Café Visits</span>
              <span className="text-xs font-bold">12 times</span>
            </div>
            <div className="w-full h-1.5 bg-black/5 rounded-full overflow-hidden">
               <div className="h-full bg-gold w-3/4" />
            </div>
            <p className="text-[10px] text-black/50 leading-relaxed italic">
              "Pattern: Mostly after 6 PM → usually alone. High advertising value for food-delivery apps."
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 bg-white border-t border-black/5">
        <button
          onClick={() => { trackComplete(); onNext() }}
          className="w-full py-4 rounded-2xl font-sans font-bold text-black bg-gold shadow-lg shadow-gold/20"
          style={{ background: 'linear-gradient(135deg,#F0D060,#D4AF37)' }}
        >
          Secure My Information →
        </button>
      </div>
    </div>
  )
}

/* ─── 6. Action Slide: Immediate Control ────────────── */
function SlideAction({ onDone }) {
  const { trackEnter, trackComplete } = useDropoffTracker(4)
  const [success, setSuccess] = useState(false)

  useEffect(() => { trackEnter() }, [])

  const handleAction = () => {
    setSuccess(true)
    setTimeout(() => {
      trackComplete(); onDone()
    }, 2000)
  }

  return (
    <div className="flex flex-col items-center justify-center h-full px-8 text-center bg-[#080808]">
      <AnimatePresence mode="wait">
        {!success ? (
          <motion.div
            key="action"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="flex flex-col items-center"
          >
            <div className="w-20 h-20 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-8">
              <span className="text-3xl text-red-500">🛡️</span>
            </div>
            <h2 className="font-serif text-3xl font-bold text-white mb-4">Take Control Now</h2>
            <p className="font-sans text-white/50 text-sm mb-10 max-w-xs">
              With one tap, we will revoke standard tracking access and route all future data through your personal Hushh Agent.
            </p>
            <button
              onClick={handleAction}
              className="px-10 py-5 rounded-2xl font-sans font-bold text-black bg-white shadow-xl shadow-white/10"
            >
              Lock all data sharing
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center"
          >
            <div className="w-24 h-24 rounded-full bg-green-500 flex items-center justify-center mb-8 shadow-2xl shadow-green-500/30">
              <svg viewBox="0 0 24 24" width="40" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h2 className="font-serif text-3xl font-bold text-white mb-4">Vault Secured</h2>
            <p className="font-sans text-white/50 text-sm">Welcome to your sovereign digital life.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ─── Main Onboarding Component ───────────────────── */
export default function Onboarding({ onComplete }) {
  const [slide, setSlide] = useState(0)
  const [direction, setDirection] = useState(1)

  const slides = [
    <SlideEntry onNext={() => setSlide(1)} />,
    <SlideRevealCards onNext={() => setSlide(2)} />,
    <SlideDissonance onNext={() => setSlide(3)} />,
    <SlideDashboard onNext={() => setSlide(4)} />,
    <SlideAction onDone={onComplete} />,
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-md"
    >
      <div className="relative w-full h-full max-w-md bg-white overflow-hidden md:h-[800px] md:max-h-[95vh] md:rounded-[40px] md:shadow-2xl">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={slide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0"
          >
            {slides[slide]}
          </motion.div>
        </AnimatePresence>

        {/* Timeline Indicator (Progress Bar) */}
        <div className="absolute top-4 left-6 right-6 flex gap-1.5 z-10">
          {slides.map((_, i) => (
            <div
              key={i}
              className="flex-1 h-1 rounded-full overflow-hidden bg-white/20"
            >
              <motion.div
                className="h-full bg-gold"
                initial={{ width: '0%' }}
                animate={{ width: i < slide ? '100%' : i === slide ? '100%' : '0%' }}
                transition={{ duration: 0.5 }}
              />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
