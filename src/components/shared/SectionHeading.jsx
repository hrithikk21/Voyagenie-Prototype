import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, desc, align = 'center' }) {
  const alignClass = align === 'left' ? 'items-start text-left' : 'items-center text-center'
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`flex flex-col ${alignClass} gap-4 max-w-2xl ${align === 'center' ? 'mx-auto' : ''}`}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="text-3xl sm:text-4xl font-semibold text-ocean-950 leading-tight">{title}</h2>
      {desc && <p className="text-ink-500 text-base sm:text-lg leading-relaxed">{desc}</p>}
    </motion.div>
  )
}
