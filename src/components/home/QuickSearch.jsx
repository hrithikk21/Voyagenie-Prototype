import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiMapPin, FiCalendar, FiDollarSign, FiUsers, FiArrowRight } from 'react-icons/fi'

export default function QuickSearch() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ destination: '', dates: '', budget: '', travellers: '2 Adults' })

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/planner', { state: form })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white/95 backdrop-blur-xl rounded-xl3 shadow-glow p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.1fr_0.9fr_1fr_auto] gap-3 lg:gap-2 lg:items-center border border-white/60"
    >
      <Field icon={<FiMapPin />} label="Destination">
        <input
          value={form.destination}
          onChange={update('destination')}
          placeholder="Where to?"
          className="w-full bg-transparent text-sm font-medium text-ocean-950 placeholder:text-ink-500/60 focus:outline-none"
        />
      </Field>

      <Field icon={<FiCalendar />} label="Travel dates">
        <input
          value={form.dates}
          onChange={update('dates')}
          placeholder="Add dates"
          className="w-full bg-transparent text-sm font-medium text-ocean-950 placeholder:text-ink-500/60 focus:outline-none"
        />
      </Field>

      <Field icon={<FiDollarSign />} label="Budget">
        <input
          value={form.budget}
          onChange={update('budget')}
          placeholder="e.g. ₹80,000"
          className="w-full bg-transparent text-sm font-medium text-ocean-950 placeholder:text-ink-500/60 focus:outline-none"
        />
      </Field>

      <Field icon={<FiUsers />} label="Travellers">
        <select
          value={form.travellers}
          onChange={update('travellers')}
          className="w-full bg-transparent text-sm font-medium text-ocean-950 focus:outline-none"
        >
          <option>1 Adult</option>
          <option>2 Adults</option>
          <option>2 Adults, 1 Child</option>
          <option>Family (4+)</option>
          <option>Group (6+)</option>
        </select>
      </Field>

      <button type="submit" className="btn-primary !rounded-xl2 lg:!rounded-full w-full lg:w-auto !px-6 h-full py-4">
        <span className="lg:hidden">Generate Trip</span>
        <FiArrowRight className="hidden lg:inline" size={18} />
      </button>
    </form>
  )
}

function Field({ icon, label, children }) {
  return (
    <div className="flex flex-col gap-1 px-4 py-2.5 rounded-2xl hover:bg-ocean-50/60 transition-colors lg:border-r lg:border-ocean-100 lg:last-of-type:border-none">
      <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-ocean-500">
        {icon} {label}
      </span>
      {children}
    </div>
  )
}
