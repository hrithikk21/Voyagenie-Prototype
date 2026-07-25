import { motion } from 'framer-motion'
import { FiArrowRight, FiPlay } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import QuickSearch from './QuickSearch.jsx'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ocean-950">
      <img
        src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1800&q=80"
        alt="Aerial view of a turquoise coastline"
        className="absolute inset-0 w-full h-full object-cover opacity-50"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ocean-950/70 via-ocean-950/60 to-ocean-950" />
      <div className="absolute inset-0 bg-radial-fade" />

      <div className="relative container-px max-w-7xl mx-auto pt-32 pb-40 sm:pt-40 sm:pb-52 flex flex-col items-center text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="eyebrow bg-white/10 text-ocean-100 mb-6"
        >
          Introducing Voyagenie AI
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-white font-display text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[1.08] max-w-4xl"
        >
          Plan your perfect trip <span className="italic font-normal text-ocean-300">with AI</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-ocean-100/85 text-lg sm:text-xl max-w-2xl mt-6 leading-relaxed"
        >
          Tell us where, when and how — Voyagenie builds a complete day-by-day itinerary with weather, maps and budgets, in under a minute.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 mt-10"
        >
          <Link to="/planner" className="btn-primary text-base !px-8 !py-4">
            Generate Itinerary <FiArrowRight />
          </Link>
          <button className="inline-flex items-center gap-3 text-white/90 font-medium hover:text-white transition-colors">
            <span className="grid place-items-center w-11 h-11 rounded-full bg-white/10 backdrop-blur">
              <FiPlay />
            </span>
            Watch how it works
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="relative container-px max-w-5xl mx-auto -mt-28 sm:-mt-32 pb-16 z-10"
      >
        <QuickSearch />
      </motion.div>
    </section>
  )
}
