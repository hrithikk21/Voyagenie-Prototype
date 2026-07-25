import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'
import { testimonials } from '../../data/dummyData.js'
import SectionHeading from '../shared/SectionHeading.jsx'

export default function Testimonials() {
  return (
    <section className="py-24 container-px max-w-7xl mx-auto">
      <SectionHeading
        eyebrow="Loved by travellers"
        title="Trips planned, memories made"
        desc="A few words from people who let Voyagenie do the heavy lifting."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="card-surface p-6 flex flex-col gap-4"
          >
            <div className="flex items-center gap-1 text-amber-400">
              {Array.from({ length: 5 }).map((_, s) => (
                <FiStar key={s} className={s < t.rating ? 'fill-amber-400' : 'opacity-30'} />
              ))}
            </div>
            <p className="text-sm text-ink-700 leading-relaxed italic">&ldquo;{t.quote}&rdquo;</p>
            <div className="flex items-center gap-3 mt-auto pt-3 border-t border-ocean-100">
              <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
              <div>
                <p className="text-sm font-semibold text-ocean-950">{t.name}</p>
                <p className="text-xs text-ink-500">{t.location}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
