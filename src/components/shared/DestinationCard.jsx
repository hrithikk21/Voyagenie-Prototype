import { motion } from 'framer-motion'
import { FiArrowUpRight, FiStar } from 'react-icons/fi'
import { Link } from 'react-router-dom'

export default function DestinationCard({ destination, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
      className="group relative shrink-0 w-[260px] sm:w-[300px] rounded-xl3 overflow-hidden shadow-card hover:shadow-glow transition-shadow duration-500"
    >
      <Link to="/planner" className="block">
        <div className="relative h-80 overflow-hidden">
          <img
            src={destination.image}
            alt={destination.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/85 via-ocean-950/10 to-transparent" />

          <div className="absolute top-4 right-4 flex items-center gap-1 bg-white/90 backdrop-blur px-2.5 py-1 rounded-full text-xs font-semibold text-ocean-800">
            <FiStar className="text-amber-400" /> {destination.rating}
          </div>

          <div className="absolute bottom-0 p-5 text-white w-full">
            <p className="text-xs uppercase tracking-wider text-ocean-100/90 mb-1">{destination.tagline}</p>
            <div className="flex items-end justify-between gap-2">
              <div>
                <h3 className="font-display text-xl font-semibold">{destination.name}</h3>
                <p className="text-sm text-ocean-100/80 mt-0.5">From ₹{destination.from.toLocaleString('en-IN')}</p>
              </div>
              <span className="grid place-items-center w-9 h-9 rounded-full bg-white/15 group-hover:bg-amber-400 group-hover:text-ocean-950 transition-colors duration-300">
                <FiArrowUpRight />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
