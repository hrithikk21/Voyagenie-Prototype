import { motion } from 'framer-motion'
import { FiCpu, FiCloudRain, FiPieChart, FiMap, FiHeadphones } from 'react-icons/fi'
import { whyChooseUs } from '../../data/dummyData.js'
import SectionHeading from '../shared/SectionHeading.jsx'

const icons = {
  ai: FiCpu,
  weather: FiCloudRain,
  budget: FiPieChart,
  map: FiMap,
  support: FiHeadphones,
}

export default function WhyChooseUs() {
  return (
    <section className="py-24 container-px max-w-7xl mx-auto">
      <SectionHeading
        eyebrow="Why Voyagenie"
        title="Everything a trip needs, planned automatically"
        desc="No spreadsheets, no fifteen open tabs. Voyagenie brings the whole planning process into one place."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5 mt-14">
        {whyChooseUs.map((f, i) => {
          const Icon = icons[f.icon]
          return (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card-surface p-6 flex flex-col gap-4 hover:-translate-y-1.5 hover:shadow-glow transition-all duration-400"
            >
              <span className="grid place-items-center w-12 h-12 rounded-2xl bg-ocean-gradient text-white text-xl">
                <Icon />
              </span>
              <h3 className="font-display font-semibold text-ocean-950 text-lg leading-snug">{f.title}</h3>
              <p className="text-sm text-ink-500 leading-relaxed">{f.desc}</p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
