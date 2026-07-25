import { motion } from 'framer-motion'

const colors = ['#0B4F6C', '#12588A', '#3A86FF', '#8ECDFF', '#F2A65A']

export default function BudgetBreakdown({ budget }) {
  return (
    <div className="card-surface p-6">
      <div className="flex items-end justify-between mb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-ocean-500 mb-1">Estimated total budget</p>
          <p className="font-display text-3xl font-semibold text-ocean-950">{budget.currency}{budget.total.toLocaleString('en-IN')}</p>
        </div>
        <span className="text-xs text-ink-500">per couple</span>
      </div>

      <div className="flex w-full h-3 rounded-full overflow-hidden mb-6">
        {budget.breakdown.map((b, i) => (
          <motion.div
            key={b.label}
            initial={{ width: 0 }}
            whileInView={{ width: `${(b.amount / budget.total) * 100}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: 'easeOut' }}
            style={{ backgroundColor: colors[i % colors.length] }}
          />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-y-3 gap-x-4">
        {budget.breakdown.map((b, i) => (
          <div key={b.label} className="flex items-center gap-2 text-sm">
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: colors[i % colors.length] }} />
            <span className="text-ink-700 flex-1">{b.label}</span>
            <span className="font-semibold text-ocean-950">{budget.currency}{b.amount.toLocaleString('en-IN')}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
