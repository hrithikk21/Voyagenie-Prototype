import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiCompass, FiCloud, FiMapPin, FiPieChart } from 'react-icons/fi'

const steps = [
  { icon: FiCompass, label: 'Reading your preferences' },
  { icon: FiMapPin, label: 'Mapping the best routes' },
  { icon: FiCloud, label: 'Pulling live weather data' },
  { icon: FiPieChart, label: 'Balancing your budget' },
]

export default function GeneratingLoader() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % steps.length), 900)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="relative w-28 h-28 mb-10">
        <motion.span
          className="absolute inset-0 rounded-full border-2 border-ocean-200 border-t-ocean-600"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
        />
        <div className="absolute inset-3 rounded-full bg-ocean-gradient grid place-items-center text-white text-3xl animate-floaty">
          <FiCompass />
        </div>
      </div>

      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ocean-950 mb-3">Voyagenie is crafting your itinerary</h2>
      <p className="text-ink-500 max-w-md mb-10">Our AI is comparing thousands of local combinations to build your perfect day-by-day plan.</p>

      <div className="flex flex-col gap-3 w-full max-w-sm">
        {steps.map((s, i) => {
          const Icon = s.icon
          const done = i < active
          const current = i === active
          return (
            <div
              key={s.label}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl border text-sm font-medium transition-colors duration-300 ${
                done ? 'bg-ocean-50 border-ocean-100 text-ocean-700' : current ? 'bg-white border-ocean-300 shadow-soft text-ocean-800' : 'bg-white border-ocean-100 text-ink-500'
              }`}
            >
              <Icon className={current ? 'animate-pulse' : ''} />
              {s.label}
            </div>
          )
        })}
      </div>
    </div>
  )
}
