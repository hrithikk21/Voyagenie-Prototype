import { motion } from 'framer-motion'
import { FiStar, FiClock, FiMapPin } from 'react-icons/fi'
import { Link } from 'react-router-dom'

export default function PackageCard({ pkg, index = 0 }) {
  const discount = Math.round(((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100)
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: 'easeOut' }}
      className="card-surface overflow-hidden group flex flex-col h-full hover:shadow-glow hover:-translate-y-1.5 transition-all duration-500"
    >
      <div className="relative h-56 overflow-hidden">
        <img src={pkg.image} alt={pkg.destination} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
        {discount > 0 && (
          <span className="absolute top-4 left-4 bg-amber-400 text-ocean-950 text-xs font-bold px-3 py-1 rounded-full">
            {discount}% OFF
          </span>
        )}
        <span className="absolute top-4 right-4 bg-white/90 backdrop-blur text-xs font-semibold text-ocean-800 px-2.5 py-1 rounded-full flex items-center gap-1">
          <FiStar className="text-amber-400" /> {pkg.rating} <span className="text-ink-500 font-normal">({pkg.reviews})</span>
        </span>
      </div>

      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-center gap-1.5 text-ink-500 text-xs mb-2">
          <FiMapPin className="text-ocean-500" /> {pkg.destination}
        </div>
        <h3 className="font-display text-lg font-semibold text-ocean-950 mb-2 leading-snug">{pkg.title}</h3>
        <p className="text-sm text-ink-500 mb-4 leading-relaxed line-clamp-2">{pkg.summary}</p>

        <div className="flex flex-wrap gap-2 mb-5">
          {pkg.tags.map((t) => (
            <span key={t} className="text-[11px] font-medium bg-ocean-50 text-ocean-700 px-2.5 py-1 rounded-full">{t}</span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between text-sm text-ink-500 mb-5">
          <span className="flex items-center gap-1.5"><FiClock className="text-ocean-500" /> {pkg.duration}</span>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs text-ink-500 line-through">₹{pkg.originalPrice.toLocaleString('en-IN')}</p>
            <p className="font-display text-2xl font-semibold text-ocean-950">₹{pkg.price.toLocaleString('en-IN')}<span className="text-xs font-body text-ink-500 font-normal"> /person</span></p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-5">
          <Link to={`/packages/${pkg.id}`} className="btn-secondary !px-4 !py-2.5 text-sm">View Details</Link>
          <Link to="/planner" className="btn-primary !px-4 !py-2.5 text-sm">Book Now</Link>
        </div>
      </div>
    </motion.div>
  )
}
