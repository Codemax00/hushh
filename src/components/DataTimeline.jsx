import { motion } from 'framer-motion'

const timelineData = [
  { year: '2022', event: 'First Purchase recorded', detail: 'Bought Nike shoes (Size 9)', icon: '👕' },
  { year: '2023', event: 'Preference Drift', detail: 'Changed size preference to Size 9.5', icon: '📈' },
  { year: '2024', event: 'New Brand Shift', detail: 'Moved from Nike to Adidas for comfort', icon: '👟' },
  { year: 'TODAY', event: 'Identity Mapped', detail: 'Hushh Agent has secured this timeline', icon: '🛡️' }
]

export default function DataTimeline() {
  return (
    <section className="bg-black py-28 px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-xs uppercase tracking-[0.3em] font-bold text-white/40 mb-4">Identity Evolution</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">Data Timeline Playback</h2>
          <p className="text-white/50 max-w-lg mx-auto">Your identity isn't static. It's an evolution we help you own.</p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 hidden md:block" />

          <div className="flex flex-col gap-12 relative z-10">
            {timelineData.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Year Bubble */}
                <div className="flex-1 text-center md:text-right">
                  {i % 2 === 0 ? (
                    <div className="hidden md:block">
                      <span className="text-5xl font-serif italic text-white/10 font-bold">{item.year}</span>
                    </div>
                  ) : null}
                </div>

                {/* Center Icon */}
                <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-2xl relative">
                  <div className="absolute inset-0 rounded-full bg-white/2 animate-ping" style={{ animationDuration: '3s' }} />
                  {item.icon}
                </div>

                {/* Content */}
                <div className="flex-1 text-center md:text-left">
                  {i % 2 !== 0 ? (
                    <div className="hidden md:block mb-2">
                      <span className="text-5xl font-serif italic text-white/10 font-bold">{item.year}</span>
                    </div>
                  ) : null}
                  <div className="md:hidden mb-1">
                    <span className="text-sm font-bold text-gold">{item.year}</span>
                  </div>
                  <h3 className="text-white font-bold text-xl mb-2">{item.event}</h3>
                  <p className="text-white/40 text-sm">{item.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
