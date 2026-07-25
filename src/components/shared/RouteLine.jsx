import { motion } from 'framer-motion'

/**
 * Voyagenie's signature "flight path" motif — a dashed route line that
 * draws itself in on scroll, with a plane travelling along it.
 * Used sparingly as a connective device between sections/steps/pins.
 */
export default function RouteLine({ d, viewBox = '0 0 1000 100', className = '', planePath = true, duration = 2.2 }) {
  return (
    <svg
      viewBox={viewBox}
      className={className}
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <motion.path
        d={d}
        stroke="#8ECDFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        className="route-dash"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration, ease: 'easeInOut' }}
      />
      {planePath && (
        <motion.circle
          r="5"
          fill="#3A86FF"
          initial={{ offsetDistance: '0%', opacity: 0 }}
          whileInView={{ offsetDistance: '100%', opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration, ease: 'easeInOut' }}
          style={{ offsetPath: `path('${d}')`, offsetRotate: 'auto' }}
        />
      )}
    </svg>
  )
}
