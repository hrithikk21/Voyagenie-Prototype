import { motion } from 'framer-motion'
import { FiMapPin, FiCpu, FiCloudDrizzle, FiDownload } from 'react-icons/fi'
import { howItWorks } from '../../data/dummyData.js'
import SectionHeading from '../shared/SectionHeading.jsx'
import RouteLine from '../shared/RouteLine.jsx'

const stepIcons = [FiMapPin, FiCpu, FiCloudDrizzle, FiDownload]

export default function HowItWorks() {
  return (
    <section className="py-24 bg-ocean-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-fade opacity-60" />
      <div className="container-px max-w-7xl mx-auto relative">
        <SectionHeading
          eyebrow="The journey"
          title="How Voyagenie plans your trip"
          desc="From a single search box to a downloadable itinerary — four steps, one flight path."
        />

        <div className="relative mt-20 hidden lg:block">
          <RouteLine
            d="M 40 60 C 260 -20, 480 140, 700 60 S 960 -20, 960 60"
            viewBox="0 0 1000 100"
            className="absolute -top-6 left-0 w-full h-24"
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 mt-4 lg:mt-6">
          {howItWorks.map((s, i) => {
            const Icon = stepIcons[i]
            return (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-start gap-4"
              >
                <span className="grid place-items-center w-14 h-14 rounded-2xl bg-white/10 text-white text-2xl backdrop-blur">
                  <Icon />
                </span>
                <span className="text-ocean-300 font-display text-sm tracking-widest">{s.step}</span>
                <h3 className="text-white font-display text-xl font-semibold leading-snug">{s.title}</h3>
                <p className="text-ocean-100/70 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
