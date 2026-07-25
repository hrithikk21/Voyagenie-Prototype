import { FiPackage, FiMap, FiUsers, FiImage } from 'react-icons/fi'

const icons = { package: FiPackage, map: FiMap, users: FiUsers, gallery: FiImage }

export default function StatCard({ stat }) {
  const Icon = icons[stat.icon]
  return (
    <div className="card-surface p-6 flex items-center gap-4">
      <span className="grid place-items-center w-12 h-12 rounded-2xl bg-ocean-gradient text-white text-xl shrink-0">
        <Icon />
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">{stat.label}</p>
        <p className="font-display text-2xl font-semibold text-ocean-950">{stat.value.toLocaleString('en-IN')}</p>
        <p className="text-xs text-ocean-600 mt-0.5">{stat.delta}</p>
      </div>
    </div>
  )
}
