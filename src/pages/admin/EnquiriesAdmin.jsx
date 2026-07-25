import { useState } from 'react'
import { enquiries as initialEnquiries } from '../../data/dummyData.js'

const statuses = ['New', 'Contacted', 'Converted', 'Closed']

const styles = {
  New: 'bg-ocean-50 text-ocean-700',
  Contacted: 'bg-amber-300/30 text-amber-500',
  Converted: 'bg-green-100 text-green-700',
  Closed: 'bg-ink-500/10 text-ink-500',
}

export default function EnquiriesAdmin() {
  const [list, setList] = useState(initialEnquiries)

  const updateStatus = (id, status) => setList((l) => l.map((e) => (e.id === id ? { ...e, status } : e)))

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ocean-950">Enquiries</h1>
        <p className="text-ink-500 mt-1">Track and respond to leads generated from the contact form and planner.</p>
      </div>

      <div className="card-surface overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-ink-500 uppercase tracking-wide bg-cloud-100">
              <th className="py-4 px-6 font-medium">Name</th>
              <th className="py-4 px-6 font-medium">Email</th>
              <th className="py-4 px-6 font-medium">Destination</th>
              <th className="py-4 px-6 font-medium">Date</th>
              <th className="py-4 px-6 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {list.map((e) => (
              <tr key={e.id} className="border-t border-ocean-50">
                <td className="py-3.5 px-6 font-medium text-ocean-950">{e.name}</td>
                <td className="py-3.5 px-6 text-ink-700">{e.email}</td>
                <td className="py-3.5 px-6 text-ink-700">{e.destination}</td>
                <td className="py-3.5 px-6 text-ink-500">{e.date}</td>
                <td className="py-3.5 px-6">
                  <select
                    value={e.status}
                    onChange={(ev) => updateStatus(e.id, ev.target.value)}
                    className={`text-xs font-semibold px-2.5 py-1.5 rounded-full border-none focus:outline-none focus:ring-2 focus:ring-ocean-300 ${styles[e.status]}`}
                  >
                    {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
