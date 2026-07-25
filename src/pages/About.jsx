import { motion } from 'framer-motion'
import { FiTarget, FiEye, FiCpu, FiCloud, FiPieChart, FiMap } from 'react-icons/fi'
import SectionHeading from '../components/shared/SectionHeading.jsx'
import { galleryImages } from '../data/dummyData.js'

const stats = [
  { value: '3,860+', label: 'Trips planned' },
  { value: '54', label: 'Countries covered' },
  { value: '4.8/5', label: 'Average trip rating' },
  { value: '<60s', label: 'Avg. itinerary time' },
]

const services = [
  { icon: FiCpu, title: 'AI Itinerary Generation', desc: 'Full day-by-day plans built from your preferences in seconds.' },
  { icon: FiCloud, title: 'Live Weather Integration', desc: 'Forecasts layered onto every day so you can pack and plan smart.' },
  { icon: FiPieChart, title: 'Smart Budgeting', desc: 'Transparent cost breakdowns that adjust to your travel style.' },
  { icon: FiMap, title: 'Interactive Trip Maps', desc: 'Every stop pinned and routed across your entire journey.' },
]

export default function About() {
  return (
    <div className="bg-sky-gradient">
      <section className="relative overflow-hidden bg-ocean-950 py-28">
        <img
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1800&q=80"
          alt="Traveller looking at a mountain vista"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ocean-950/60 to-ocean-950" />
        <div className="relative container-px max-w-4xl mx-auto text-center text-white">
          <span className="eyebrow bg-white/10 text-ocean-100 mb-6">Our story</span>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-tight">Built by travellers, tired of planning spreadsheets</h1>
          <p className="text-ocean-100/85 text-lg mt-6 leading-relaxed max-w-2xl mx-auto">
            Voyagenie started as a weekend project between three friends who kept losing hours to browser tabs before every trip. Today it plans full itineraries in the time it takes to make coffee.
          </p>
        </div>
      </section>

      <section className="container-px max-w-6xl mx-auto py-24 grid md:grid-cols-2 gap-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="card-surface p-8"
        >
          <span className="grid place-items-center w-12 h-12 rounded-2xl bg-ocean-gradient text-white text-xl mb-5"><FiTarget /></span>
          <h3 className="font-display text-xl font-semibold text-ocean-950 mb-3">Our mission</h3>
          <p className="text-ink-500 leading-relaxed">To turn trip planning from a chore into a five-minute conversation — so the only thing left to do is pack.</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="card-surface p-8"
        >
          <span className="grid place-items-center w-12 h-12 rounded-2xl bg-ocean-gradient text-white text-xl mb-5"><FiEye /></span>
          <h3 className="font-display text-xl font-semibold text-ocean-950 mb-3">Our vision</h3>
          <p className="text-ink-500 leading-relaxed">A world where every traveller, regardless of budget or experience, has access to the kind of itinerary only a personal travel concierge could once offer.</p>
        </motion.div>
      </section>

      <section className="bg-ocean-950 py-20">
        <div className="container-px max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <p className="font-display text-3xl sm:text-4xl font-semibold text-ocean-300">{s.value}</p>
              <p className="text-ocean-100/70 text-sm mt-2">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container-px max-w-6xl mx-auto py-24">
        <SectionHeading eyebrow="What we do" title="Our services" desc="Every part of the trip-planning process, handled in one place." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="card-surface p-6"
              >
                <span className="grid place-items-center w-11 h-11 rounded-2xl bg-ocean-50 text-ocean-700 text-lg mb-4"><Icon /></span>
                <h4 className="font-semibold text-ocean-950 mb-2">{s.title}</h4>
                <p className="text-sm text-ink-500 leading-relaxed">{s.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </section>

      <section className="container-px max-w-6xl mx-auto pb-24">
        <SectionHeading eyebrow="Gallery" title="Trips our travellers have taken" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14">
          {galleryImages.slice(0, 8).map((img, i) => (
            <motion.img
              key={img}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              src={img}
              alt=""
              className={`w-full object-cover rounded-2xl ${i % 3 === 0 ? 'h-64' : 'h-40'}`}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
