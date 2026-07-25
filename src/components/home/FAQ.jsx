import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiPlus } from 'react-icons/fi'
import { faqs } from '../../data/dummyData.js'
import SectionHeading from '../shared/SectionHeading.jsx'

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section className="py-24 bg-cloud-100/60">
      <div className="container-px max-w-4xl mx-auto">
        <SectionHeading eyebrow="FAQ" title="Questions, answered" desc="Everything you might want to know before planning your first AI trip." />

        <div className="mt-14 flex flex-col gap-3">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className="card-surface overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-medium text-ocean-950">{f.q}</span>
                  <span className={`shrink-0 grid place-items-center w-8 h-8 rounded-full bg-ocean-50 text-ocean-700 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
                    <FiPlus size={16} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm text-ink-500 leading-relaxed">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
