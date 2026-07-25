import { motion } from 'framer-motion'
import { FiSunrise, FiSun, FiSunset, FiCheck } from 'react-icons/fi'

export default function ItineraryDay({ day, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.3) }}
      className="relative pl-12 sm:pl-16"
    >
      {/* timeline rail */}
      <div className="absolute left-3.5 sm:left-5 top-1 bottom-0 w-px bg-ocean-100" />
      <span className="absolute left-0 top-0 grid place-items-center w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-ocean-gradient text-white text-xs sm:text-sm font-bold shadow-soft">
        {day.day}
      </span>

      <div className="card-surface p-6 mb-10">
        <div className="flex items-center justify-between flex-wrap gap-2 mb-5">
          <h3 className="font-display text-xl font-semibold text-ocean-950">Day {day.day} · {day.title}</h3>
        </div>

        <div className="grid sm:grid-cols-3 gap-5 mb-6">
          <TimeBlock icon={<FiSunrise />} label="Morning" text={day.morning} />
          <TimeBlock icon={<FiSun />} label="Afternoon" text={day.afternoon} />
          <TimeBlock icon={<FiSunset />} label="Evening" text={day.evening} />
        </div>

        <div className="border-t border-ocean-100 pt-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-ocean-500 mb-3">Today&rsquo;s checklist</p>
          <div className="flex flex-wrap gap-2.5">
            {day.checklist.map((c) => (
              <span key={c} className="flex items-center gap-1.5 text-sm text-ink-700 bg-ocean-50 px-3 py-1.5 rounded-full">
                <FiCheck className="text-ocean-600" size={14} /> {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function TimeBlock({ icon, label, text }) {
  return (
    <div className="rounded-2xl bg-cloud-100 p-4 flex flex-col gap-2">
      <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-ocean-700">
        {icon} {label}
      </span>
      <p className="text-sm text-ink-700 leading-relaxed">{text}</p>
    </div>
  )
}
