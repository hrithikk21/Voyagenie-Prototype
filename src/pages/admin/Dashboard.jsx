import { FiArrowUpRight } from 'react-icons/fi'
import { adminStats, enquiries, packages } from '../../data/dummyData.js'
import StatCard from '../../components/admin/StatCard.jsx'

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ocean-950">Welcome back, Admin</h1>
        <p className="text-ink-500 mt-1">Here&rsquo;s what&rsquo;s happening across Voyagenie today.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {adminStats.map((s) => <StatCard key={s.label} stat={s} />)}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card-surface p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display text-lg font-semibold text-ocean-950">Recent enquiries</h3>
            <span className="text-xs text-ocean-600 flex items-center gap-1 font-medium">View all <FiArrowUpRight size={12} /></span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-ink-500 uppercase tracking-wide border-b border-ocean-100">
                  <th className="pb-3 font-medium">Name</th>
                  <th className="pb-3 font-medium">Destination</th>
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {enquiries.slice(0, 5).map((e) => (
                  <tr key={e.id} className="border-b border-ocean-50 last:border-0">
                    <td className="py-3 font-medium text-ocean-950">{e.name}</td>
                    <td className="py-3 text-ink-700">{e.destination}</td>
                    <td className="py-3 text-ink-500">{e.date}</td>
                    <td className="py-3">
                      <StatusBadge status={e.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card-surface p-6">
          <h3 className="font-display text-lg font-semibold text-ocean-950 mb-5">Top performing packages</h3>
          <div className="flex flex-col gap-4">
            {packages.slice(0, 4).map((p) => (
              <div key={p.id} className="flex items-center gap-3">
                <img src={p.image} alt="" className="w-12 h-12 rounded-xl object-cover shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-ocean-950 truncate">{p.title}</p>
                  <p className="text-xs text-ink-500">{p.reviews} bookings</p>
                </div>
                <span className="text-xs font-semibold text-ocean-700 shrink-0">★ {p.rating}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function StatusBadge({ status }) {
  const styles = {
    New: 'bg-ocean-50 text-ocean-700',
    Contacted: 'bg-amber-300/30 text-amber-500',
    Converted: 'bg-green-100 text-green-700',
    Closed: 'bg-ink-500/10 text-ink-500',
  }
  return <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${styles[status] || styles.New}`}>{status}</span>
}
